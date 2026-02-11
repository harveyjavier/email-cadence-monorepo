import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { AppService } from './app.service';
import { Cadence, Step } from '../../../types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('cadences')
  createCadence(@Body() cadence: Cadence) {
    return this.appService.createCadence(cadence);
  }

  @Get('cadences/:id')
  getCadence(@Param('id') id: string) {
    return this.appService.getCadence(id);
  }

  @Put('cadences/:id')
  updateCadence(@Param('id') id: string, @Body() updated: Cadence) {
    return this.appService.updateCadence(id, updated);
  }

  @Post('enrollments')
  enroll(@Body() body: { cadenceId: string; contactEmail: string }) {
    return this.appService.enroll(body.cadenceId, body.contactEmail);
  }

  @Get('enrollments/:id')
  getEnrollment(@Param('id') id: string) {
    return this.appService.getEnrollmentState(id);
  }

  @Post('enrollments/:id/update-cadence')
  updateEnrollmentCadence(@Param('id') id: string, @Body() body: { steps: Step[] }) {
    return this.appService.updateEnrollmentCadence(id, body.steps);
  }
}
