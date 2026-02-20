import { Injectable, Scope } from '@nestjs/common';
import { AssignmentDto } from '../../dto/assignment/assignment.dto';

@Injectable({ scope: Scope.REQUEST })
export class AssignmentContext {
  private assignment: AssignmentDto;

  async setAssignment(assignment: AssignmentDto) {
    this.assignment = assignment;

    return this.getAssignment();
  }

  getAssignment(): AssignmentDto {
    return this.assignment;
  }

  getID(): AssignmentDto['id'] {
    return this.assignment.id;
  }
}
