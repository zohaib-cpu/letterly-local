import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { AssignmentProgress } from '../../entities/assignment-progress.entity';

@Injectable()
export class AssignmentProgressService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(AssignmentProgress)
    private readonly assignmentProgressRepository: Repository<AssignmentProgress>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.assignmentProgressRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.progress,
    }));
  }
}
