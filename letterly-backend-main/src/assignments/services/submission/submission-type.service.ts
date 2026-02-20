import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { SubmissionType } from '../../entities/submission-type.entity';

@Injectable()
export class SubmissionTypeService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(SubmissionType)
    private readonly submissionTypeRepository: Repository<SubmissionType>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.submissionTypeRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.submissionTypeName,
    }));
  }
}
