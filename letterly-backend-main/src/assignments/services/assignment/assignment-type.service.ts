import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { AssignmentType } from '../../entities/assignment-type.entity';

@Injectable()
export class AssignmentTypeService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(AssignmentType)
    private readonly assignmentTypeRepository: Repository<AssignmentType>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.assignmentTypeRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.assignmentType,
    }));
  }
}
