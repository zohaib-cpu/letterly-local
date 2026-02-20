import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { ClassTopicDto } from '../class-topic/class-topic.dto';
import { StudentLessonStatusDto } from '../student-lesson-status/student-lesson-status.dto';
export class ClassTopicWithLessonProgressDto extends ClassTopicDto {
  @ApiProperty()
  @Expose()
  studentLessonStatus: StudentLessonStatusDto;
}
