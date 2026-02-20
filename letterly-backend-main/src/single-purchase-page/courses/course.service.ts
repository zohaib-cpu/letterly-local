import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { SspCourseDto } from './dto/course.dto';
import { SearchCourseDto } from './dto/search-course.dto';
import { Course } from '../../programs/entities/course.entity';
import { DocumentService } from '../../documents/services/document/document.service';

@Injectable()
export class SspCourseService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
  ) {}

  async findAll(searchDto: SearchCourseDto): Promise<SspCourseDto[]> {
    const { search, programId } = searchDto;

    const courses = await this.courseRepository.find({
      where: {
        deletedAt: null,
        ...(search ? { courseName: ILike(`%${search}%`) } : {}),
        program: {
          id: programId,
        },
        purchasable: true,
      },
      relations: [
        'largePicture',
        'largePicture.organization',
        'largePicture.documentAccessPermission',
      ],
      select: {
        id: true,
        courseName: true,
        courseSubName: true,
        classSelector: true,
        costUSD: true,
        subscription: true,
        subscriptionFrom: true,
        subscriptionTo: true,
        order: true,
        largePicture: true,
      },
      order: {
        order: 'ASC',
        createdAt: 'DESC',
      },
    });

    if (courses.length > 0) {
      for await (const course of courses) {
        if (course.largePicture) {
          course.largePicture =
            (await this.documentService.transformDocumentToDto(
              course.largePicture,
            )) as any;
        }
      }
    }

    return plainToInstance(SspCourseDto, courses, {
      excludeExtraneousValues: true,
    });
  }
}
