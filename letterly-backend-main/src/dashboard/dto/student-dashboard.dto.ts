import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { AssignmentDto } from '../../assignments/dto/assignment/assignment.dto';
import { SubmissionDto } from '../../assignments/dto/submission/submission.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { CalendarDto } from './calendar.dto';
export class StudentDashboardDto {
  @Expose()
  @ApiProperty({ type: CalendarDto })
  public calendar: CalendarDto;

  @Expose()
  @ApiProperty({ type: [AssignmentDto] })
  public upcomingAssignments: AssignmentDto[];

  @Expose()
  @ApiProperty({ type: [SubmissionDto] })
  public feedback: SubmissionDto[];

  @Expose()
  @ApiProperty({ type: [SubmissionDto] })
  public recentlyCompleted: SubmissionDto[];

  @Expose()
  @ApiProperty({ type: [] })
  public insights: [];

  @Expose()
  @ApiProperty({ type: [ClassDto] })
  public myClasses: ClassDto[];

  @Expose()
  @ApiProperty({ type: [SubmissionDto] })
  public recentlyPublished: SubmissionDto[];
}
