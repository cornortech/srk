import cron from 'node-cron';
import { cleanupTaskData } from '../../services/taskArchiveService';

export const startTaskCleanupJob = () => {
  if (process.env.TASK_CLEANUP_ENABLED !== 'true') return;

  // 20:30 UTC is 02:15 in Nepal
  cron.schedule(
    '30 20 * * *',
    async () => {
      try {
        const result = await cleanupTaskData({ pauseMs: 200 });
        console.log('[TASK CLEANUP]', result);
      } catch (error) {
        console.error('[TASK CLEANUP] failed:', error);
      }
    },
    { timezone: 'Etc/UTC' }
  );
  console.log('[TASK CLEANUP] Nightly job scheduled');
};
