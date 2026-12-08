import mongoose from 'mongoose';
import { srkTaskActionSubmissionModel } from '../model/task/srkTaskActionSubmissionModel';
import { srkTaskEarningStatementModel } from '../model/task/srkTaskEarningStatementModel';
import { srkTaskUserArchiveModel } from '../model/task/srkTaskUserArchiveModel';

type Id = mongoose.Types.ObjectId | string;

const DAY_MS = 24 * 60 * 60 * 1000;

// Claimed and rejected submissions stay visible this long after review.
export const SUBMISSION_RETENTION_DAYS = 7;
// Analytics compares the last 28 days with the 28 before, so keep more than 56.
export const CREDIT_RETENTION_DAYS = 57;

// 'pending' and 'approved' still need action and are never removed.
const REMOVABLE_STATUSES = ['claimed', 'rejected'];
const BATCH_SIZE = 1000;

// ---------------------------------------------------------------- reads

export const getTaskArchive = async (taskUserId: Id) => {
  const archive = await srkTaskUserArchiveModel
    .findById(taskUserId)
    .select('-doneTodoIds')
    .lean();
  return {
    submissionsCount: archive?.submissionsCount ?? 0,
    coinsEarned: archive?.coinsEarned ?? 0,
    peakDayCoins: archive?.peakDayCoins ?? 0,
  };
};

export const getTaskArchiveMap = async (taskUserIds: Id[]) => {
  const archives = await srkTaskUserArchiveModel
    .find({ _id: { $in: taskUserIds } })
    .select('submissionsCount coinsEarned')
    .lean();
  return new Map(
    archives.map((a) => [
      String(a._id),
      {
        submissionsCount: a.submissionsCount ?? 0,
        coinsEarned: a.coinsEarned ?? 0,
      },
    ])
  );
};

export const getArchivedDoneTodoIds = async (taskUserId: Id) => {
  const archive = await srkTaskUserArchiveModel
    .findById(taskUserId)
    .select('doneTodoIds')
    .lean();
  return archive?.doneTodoIds ?? [];
};

export const isTaskArchivedAsDone = async (taskUserId: Id, todoId: Id) =>
  Boolean(
    await srkTaskUserArchiveModel.exists({
      _id: taskUserId,
      doneTodoIds: todoId,
    })
  );

/**
 * Aggregation stage that adds each archived total to a pipeline of credit
 * statements, shaped like one more statement. Only for all-time totals.
 */
export const unionArchivedCredits = (
  match: mongoose.FilterQuery<unknown> = {}
): mongoose.PipelineStage => ({
  $unionWith: {
    coll: srkTaskUserArchiveModel.collection.name,
    pipeline: [
      { $match: { ...match, coinsEarned: { $gt: 0 } } },
      {
        $project: {
          _id: 0,
          taskUserId: '$_id',
          coin: '$coinsEarned',
          createdAt: '$firstEarnedAt',
        },
      },
    ],
  },
});

// -------------------------------------------------------------- cleanup

export interface CleanupOptions {
  /** Count what would be removed without changing anything. */
  dryRun?: boolean;
  /** Pause between users, to leave capacity for live traffic. */
  pauseMs?: number;
  /** Receives the full documents before they are deleted. */
  onRemove?: (
    kind: 'submission' | 'statement',
    docs: unknown[]
  ) => void | Promise<void>;
  now?: Date;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const getCutoffs = (now: Date) => {
  const credits = new Date(now.getTime() - CREDIT_RETENTION_DAYS * DAY_MS);
  // Whole UTC days only, so a day's coins are never split between the summary
  // and the live records (peak day is worked out per day).
  credits.setUTCHours(0, 0, 0, 0);
  return {
    submissions: new Date(now.getTime() - SUBMISSION_RETENTION_DAYS * DAY_MS),
    credits,
  };
};

const usersWith = async (
  model: mongoose.Model<any>,
  match: mongoose.FilterQuery<unknown>
): Promise<{ _id: mongoose.Types.ObjectId; count: number }[]> =>
  model
    .aggregate([
      { $match: match },
      { $group: { _id: '$taskUserId', count: { $sum: 1 } } },
    ])
    .allowDiskUse(true);

// Moves one batch of one user's submissions into the summary, atomically.
const archiveSubmissionBatch = async (
  filter: mongoose.FilterQuery<unknown>,
  taskUserId: mongoose.Types.ObjectId,
  onRemove: CleanupOptions['onRemove']
) => {
  let removed = 0;
  await mongoose.connection.transaction(async (session) => {
    removed = 0;
    const docs = await srkTaskActionSubmissionModel
      .find(filter)
      .limit(BATCH_SIZE)
      .session(session)
      .lean();
    if (docs.length === 0) return;

    await onRemove?.('submission', docs);
    await srkTaskUserArchiveModel.updateOne(
      { _id: taskUserId },
      {
        $addToSet: {
          doneTodoIds: { $each: docs.map((d) => d.growPackageTodoId) },
        },
        $inc: { submissionsCount: docs.length },
      },
      { upsert: true, session }
    );
    const result = await srkTaskActionSubmissionModel.deleteMany(
      { _id: { $in: docs.map((d) => d._id) } },
      { session }
    );
    if (result.deletedCount !== docs.length) {
      throw new Error('Submissions changed during cleanup, rolled back');
    }
    removed = docs.length;
  });
  return removed;
};

// Moves all of one user's old credits into the summary, atomically.
const archiveCredits = async (
  taskUserId: mongoose.Types.ObjectId,
  before: Date,
  onRemove: CleanupOptions['onRemove']
) => {
  let removed = 0;
  await mongoose.connection.transaction(async (session) => {
    removed = 0;
    const docs = await srkTaskEarningStatementModel
      .find({ taskUserId, type: 'credit', createdAt: { $lt: before } })
      .session(session)
      .lean();
    if (docs.length === 0) return;

    const perDay = new Map<string, number>();
    let total = 0;
    let first = docs[0].createdAt;
    for (const doc of docs) {
      const coin = doc.coin ?? 0;
      const day = doc.createdAt.toISOString().slice(0, 10);
      perDay.set(day, (perDay.get(day) ?? 0) + coin);
      total += coin;
      if (doc.createdAt < first) first = doc.createdAt;
    }

    await onRemove?.('statement', docs);
    await srkTaskUserArchiveModel.updateOne(
      { _id: taskUserId },
      {
        $inc: { coinsEarned: total },
        $max: { peakDayCoins: Math.max(...perDay.values()) },
        $min: { firstEarnedAt: first },
      },
      { upsert: true, session }
    );
    const result = await srkTaskEarningStatementModel.deleteMany(
      { _id: { $in: docs.map((d) => d._id) } },
      { session }
    );
    if (result.deletedCount !== docs.length) {
      throw new Error('Statements changed during cleanup, rolled back');
    }
    removed = docs.length;
  });
  return removed;
};

export const cleanupTaskData = async (options: CleanupOptions = {}) => {
  const { dryRun = false, pauseMs = 0, onRemove, now = new Date() } = options;
  const cutoffs = getCutoffs(now);

  const submissionMatch = {
    status: { $in: REMOVABLE_STATUSES },
    updatedAt: { $lt: cutoffs.submissions },
  };
  // Debits (payouts) are money records and are never removed.
  const creditMatch = { type: 'credit', createdAt: { $lt: cutoffs.credits } };

  const submissionUsers = await usersWith(
    srkTaskActionSubmissionModel,
    submissionMatch
  );
  const creditUsers = await usersWith(
    srkTaskEarningStatementModel,
    creditMatch
  );
  const sum = (rows: { count: number }[]) =>
    rows.reduce((total, row) => total + row.count, 0);

  if (dryRun) {
    return {
      dryRun,
      submissions: sum(submissionUsers),
      statements: sum(creditUsers),
      failedUsers: 0,
    };
  }

  let submissions = 0;
  let statements = 0;
  let failedUsers = 0;

  for (const { _id } of submissionUsers) {
    try {
      let removed: number;
      do {
        removed = await archiveSubmissionBatch(
          { ...submissionMatch, taskUserId: _id },
          _id,
          onRemove
        );
        submissions += removed;
        if (pauseMs) await sleep(pauseMs);
      } while (removed === BATCH_SIZE);
    } catch (error) {
      failedUsers++;
      console.error(`[TASK CLEANUP] submissions of ${_id} skipped:`, error);
    }
  }

  for (const { _id } of creditUsers) {
    try {
      statements += await archiveCredits(_id, cutoffs.credits, onRemove);
      if (pauseMs) await sleep(pauseMs);
    } catch (error) {
      failedUsers++;
      console.error(`[TASK CLEANUP] statements of ${_id} skipped:`, error);
    }
  }

  return { dryRun, submissions, statements, failedUsers };
};
