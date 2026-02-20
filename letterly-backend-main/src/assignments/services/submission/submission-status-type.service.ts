import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { SubmissionStatusType } from '../../entities/submission-status-type.entity';

@Injectable()
export class SubmissionStatusTypeService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(SubmissionStatusType)
    private readonly submissionStatusTypeRepository: Repository<SubmissionStatusType>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.submissionStatusTypeRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.submissionStatusTypeName,
    }));
  }
}
