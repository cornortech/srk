import mongoose from 'mongoose';

/**
 * One small summary per task user of the submissions and coin credits that the
 * cleanup job has deleted. Anything that needs a lifetime number must add
 * these to what is still in the live collections.
 */
const srkTaskUserArchiveSchema = new mongoose.Schema(
  {
    // The task user's id
    _id: { type: mongoose.Schema.Types.ObjectId, ref: 'srkTaskUser' },
    // Tasks that must stay blocked from resubmission
    doneTodoIds: [{ type: mongoose.Schema.Types.ObjectId }],
    submissionsCount: { type: Number, default: 0 },
    coinsEarned: { type: Number, default: 0 },
    peakDayCoins: { type: Number },
    firstEarnedAt: { type: Date },
  },
  { versionKey: false }
);

export const srkTaskUserArchiveModel = mongoose.model(
  'srkTaskUserArchive',
  srkTaskUserArchiveSchema
);
