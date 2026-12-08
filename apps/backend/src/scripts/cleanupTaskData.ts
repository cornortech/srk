// Summarises and removes old task submissions and coin credits.
//
// Usage:
//   npx tsx apps/backend/src/scripts/cleanupTaskData.ts
//       dry run: only reports how much would be removed
//   npx tsx apps/backend/src/scripts/cleanupTaskData.ts --apply --backup <dir>
//       writes every removed document to <dir>, then removes it
//   npx tsx apps/backend/src/scripts/cleanupTaskData.ts --rebuild-indexes
//       deleting does not shrink indexes; this drops and recreates them one at
//       a time. Run at a quiet hour.

import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

import mongoose from 'mongoose';
import { cleanupTaskData } from '../services/taskArchiveService';

const APPLY = process.argv.includes('--apply');
const backupArg = process.argv.indexOf('--backup');
const BACKUP_DIR = backupArg > -1 ? process.argv[backupArg + 1] : undefined;

// The _id index cannot be dropped and is left as it is.
const rebuildIndexes = async () => {
  const db = mongoose.connection.db;
  if (!db) throw new Error('Not connected');
  for (const name of ['srktaskactionsubmissions', 'srktaskearningstatements']) {
    const collection = db.collection(name);
    for (const index of await collection.indexes()) {
      if (index.name === '_id_') continue;
      const { key, v: _version, ...options } = index;
      // printed first, so an interrupted run can be repaired by hand
      console.log('Rebuilding', name, JSON.stringify(index));
      await collection.dropIndex(index.name as string);
      await collection.createIndex(key, options);
    }
  }
};

const main = async () => {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
  if (APPLY && !BACKUP_DIR) throw new Error('--apply needs --backup <dir>');

  await mongoose.connect(process.env.DATABASE_URL);
  console.log('Database:', mongoose.connection.name);

  if (process.argv.includes('--rebuild-indexes')) {
    await rebuildIndexes();
    await mongoose.disconnect();
    return;
  }

  const stamp = Date.now();
  const files = new Map<string, number>();
  const result = await cleanupTaskData({
    dryRun: !APPLY,
    pauseMs: 200,
    onRemove: (kind, docs) => {
      let fd = files.get(kind);
      if (fd === undefined) {
        fs.mkdirSync(BACKUP_DIR as string, { recursive: true });
        fd = fs.openSync(
          path.join(BACKUP_DIR as string, `${kind}s-${stamp}.jsonl`),
          'wx',
          0o600
        );
        files.set(kind, fd);
      }
      // Extended JSON keeps ids and dates restorable with mongoimport
      const { EJSON } = mongoose.mongo.BSON;
      fs.writeSync(fd, docs.map((d) => EJSON.stringify(d)).join('\n') + '\n');
      fs.fsyncSync(fd);
    },
  });

  files.forEach((fd) => fs.closeSync(fd));
  console.log(result);
  await mongoose.disconnect();
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
