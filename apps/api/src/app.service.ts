import { Injectable } from '@nestjs/common';
import { Connection, WorkflowClient } from '@temporalio/client';
import { Cadence, Step, TASK_QUEUE, WORKFLOW_NAME } from '../../../types';
import * as uuid from 'uuid';

@Injectable()
export class AppService {
  private cadences: Map<string, Cadence> = new Map();
  private client: WorkflowClient;

  constructor() {
    const connection = new Connection({
      address: 'localhost:7233', // placeholder
    });
    this.client = new WorkflowClient({ connection });
  }

  createCadence(cadence: Cadence): Cadence {
    this.cadences.set(cadence.id, cadence);
    return cadence;
  }

  getCadence(id: string): Cadence | undefined {
    return this.cadences.get(id);
  }

  updateCadence(id: string, updated: Cadence): Cadence {
    if (updated.id !== id) {
      throw new Error('ID mismatch');
    }
    this.cadences.set(id, updated);
    return updated;
  }

  async enroll(cadenceId: string, contactEmail: string): Promise<{ enrollmentId: string }> {
    const cadence = this.getCadence(cadenceId);
    if (!cadence) {
      throw new Error('Cadence not found');
    }
    const enrollmentId = uuid.v4();
    await this.client.start(WORKFLOW_NAME, {
      args: [{ cadence, contactEmail }],
      taskQueue: TASK_QUEUE,
      workflowId: enrollmentId,
    });
    return { enrollmentId };
  }

  async getEnrollmentState(id: string): Promise<any> {
    const handle = this.client.getHandle(WORKFLOW_NAME, { workflowId: id });
    return await handle.query('getState');
  }

  async updateEnrollmentCadence(id: string, steps: Step[]): Promise<{ success: boolean }> {
    const handle = this.client.getHandle(WORKFLOW_NAME, { workflowId: id });
    await handle.signal('updateCadence', steps);
    return { success: true };
  }
}
