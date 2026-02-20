import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { AssignmentContext } from '../services/assignment/assignment-context.service';
import { AssignmentService } from '../services/assignment/assignment.service';
import { OrganizationContext } from '../../organizations/services/organization-context.service';

@Injectable()
export class AssignmentInterceptor implements NestInterceptor {
  constructor(
    private assignmentContext: AssignmentContext,
    private assignmentService: AssignmentService,
    private organizationContext: OrganizationContext,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const assignment = this.assignmentContext.getAssignment();
    const organization = this.organizationContext.getOrganization();

    if (assignment) {
      request['assignment'] = assignment;

      return next.handle().pipe();
    }

    if ('assignmentId' in request.params && assignment === undefined) {
      const rawAssignment = request.params.assignmentId;
      const rawStudentId = request.query.studentId;

      if (
        !rawAssignment ||
        rawAssignment === '{assignment}' ||
        rawAssignment === 'assignments'
      ) {
        throw new BadRequestException('Assignment parameter is required');
      }

      if (isNaN(rawAssignment)) {
        throw new BadRequestException('Assignment must be a valid number');
      }

      const assignment = await this.assignmentService.findOne(
        organization,
        +rawAssignment,
        rawStudentId ? +rawStudentId : undefined,
      );

      if (!assignment) {
        throw new BadRequestException('Assignment must exists in the database');
      }

      request['assignment'] = assignment;

      this.assignmentContext.setAssignment(assignment);

      request['assignment'] = assignment;
    }

    return next.handle().pipe();
  }
}
