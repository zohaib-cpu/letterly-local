import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { SubmissionTypeUsageType } from '../../entities/submission-type-usage-type.entity';

@Injectable()
export class SubmissionTypeUsageTypeService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(SubmissionTypeUsageType)
    private readonly submissionTypeUsageTypeRepository: Repository<SubmissionTypeUsageType>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.submissionTypeUsageTypeRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.submissionTypeUsageName,
    }));
  }
}
