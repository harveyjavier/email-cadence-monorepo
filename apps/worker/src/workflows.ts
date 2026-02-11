import { defineQuery, defineSignal, setHandler, proxyActivities, sleep } from '@temporalio/workflow';
import * as activities from './activities';
import { Cadence, Step, WorkflowState } from '../../../types';

const { sendEmail } = proxyActivities<typeof activities>({
  startToCloseTimeout: '10s',
});

export const updateCadenceSignal = defineSignal<[Step[]]>('updateCadence');
export const getStateQuery = defineQuery<WorkflowState>('getState');

export async function emailCadenceWorkflow({
  cadence,
  contactEmail,
}: {
  cadence: Cadence;
  contactEmail: string;
}): Promise<void> {
  let steps: Step[] = cadence.steps;
  let currentStepIndex = 0;
  let stepsVersion = 1;
  let status: string = 'RUNNING';

  setHandler(updateCadenceSignal, (newSteps) => {
    steps = newSteps;
    if (currentStepIndex >= steps.length) {
      status = 'COMPLETED';
    }
    stepsVersion++;
  });

  setHandler(getStateQuery, () => ({
    currentStepIndex,
    status,
    stepsVersion,
  }));

  while (currentStepIndex < steps.length && status === 'RUNNING') {
    const step = steps[currentStepIndex];
    if (step.type === 'SEND_EMAIL') {
      await sendEmail({
        to: contactEmail,
        subject: step.subject!,
        body: step.body!,
      });
    } else if (step.type === 'WAIT') {
      await sleep(step.seconds! * 1000);
    }
    currentStepIndex++;
  }
  status = 'COMPLETED';
}
