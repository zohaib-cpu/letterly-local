import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Repository } from 'typeorm';
import { Classes } from '../../classes/entities/classes.entity';
import { SspClassDto } from './dto/class.dto';
import { SearchClassDto } from './dto/search-class.dto';

@Injectable()
export class SspClassService {
  constructor(
    @InjectRepository(Classes)
    private readonly classRepository: Repository<Classes>,
  ) {}

  async findAll(searchDto: SearchClassDto): Promise<SspClassDto[]> {
    const { search, courseId } = searchDto;

    const queryBuilder = this.classRepository.createQueryBuilder('class');

    queryBuilder
      .innerJoin('class_course', 'cc', 'cc."classId" = class.id')
      .innerJoinAndSelect('class.classType', 'classType');

    queryBuilder.where('class.deletedAt IS NULL');

    // LA-907 - Filter out non-purchasable classes
    queryBuilder.andWhere('class.purchasable = :purchasable', {
      purchasable: true,
    });

    // LA-907 - 1 week before the designed start date of the class
    queryBuilder.andWhere("class.startAt >= NOW() + INTERVAL '7 days'");

    queryBuilder.andWhere('cc."courseId" = :courseId', { courseId });

    queryBuilder.select([
      'class.id',
      'class.className',
      'class.description',
      'class.startAt',
      'class.endAt',
      'class.duration',
      'classType.id',
      'classType.classType',
    ]);

    if (search) {
      queryBuilder.andWhere('class.className ILIKE :search', {
        search: `%${search}%`,
      });
    }

    queryBuilder.orderBy('class.order', 'ASC');
    queryBuilder.addOrderBy('class.createdAt', 'DESC');

    const classes = await queryBuilder.getMany();

    return plainToInstance(SspClassDto, classes, {
      excludeExtraneousValues: true,
    });
  }
}
