import { NativeConnection, Worker } from '@temporalio/worker';
import * as activities from './activities';
import { TASK_QUEUE } from '../../../types';

async function run() {
  const connection = await NativeConnection.connect({
    address: 'localhost:7233', // placeholder
  });

  const worker = await Worker.create({
    connection,
    namespace: 'default', // placeholder
    taskQueue: TASK_QUEUE,
    workflowsPath: require.resolve('./workflows'),
    activities,
  });

  await worker.run();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
