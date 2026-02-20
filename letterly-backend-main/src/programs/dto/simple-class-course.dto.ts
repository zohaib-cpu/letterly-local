import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform, Type } from 'class-transformer';
import { CourseDto } from './course/course.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';

export class SimpleClassCourseDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  @Type(() => Number)
  public id: number;

  @Expose()
  @ApiProperty({
    description: 'Simplified course information',
    type: 'object',
    properties: {
      id: { type: 'number' },
      courseName: { type: 'string' },
      subscription: { type: 'boolean' },
      program: {
        type: 'object',
        properties: {
          id: { type: 'number' },
          programName: { type: 'string' },
          subscription: { type: 'boolean' },
        },
      },
    },
  })
  @Transform(({ value }) => {
    if (value === null) {
      return null;
    }

    return {
      id: value.id,
      courseName: value.courseName,
      subscription: value.subscription,
      program: value.program
        ? {
            id: value.program.id,
            programName: value.program.programName,
            subscription: value.program.subscription,
          }
        : null,
    };
  })
  course: Pick<CourseDto, 'id' | 'courseName'> & {
    subscription?: boolean;
    program?: {
      id: number;
      programName: string;
      subscription: boolean;
    } | null;
  };

  @Expose()
  @ApiProperty({
    description: 'Simplified class information',
    type: 'object',
    properties: {
      id: { type: 'number' },
      className: { type: 'string' },
    },
  })
  @Transform(({ value }) => {
    if (value === null) {
      return null;
    }

    return {
      id: value.id,
      className: value.className,
    };
  })
  class: Pick<ClassDto, 'id' | 'className'>;
}
