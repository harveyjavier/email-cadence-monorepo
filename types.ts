export interface Step {
  id: string;
  type: 'SEND_EMAIL' | 'WAIT';
  subject?: string;
  body?: string;
  seconds?: number;
}

export interface Cadence {
  id: string;
  name: string;
  steps: Step[];
}

export interface WorkflowState {
  currentStepIndex: number;
  status: string;
  stepsVersion: number;
}

export const WORKFLOW_NAME = 'emailCadenceWorkflow';
export const TASK_QUEUE = 'email-queue';
