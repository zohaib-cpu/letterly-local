import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudentProgress } from '../entities/student-progress.entity';
import { LanguageContext } from '../../languages/services/language-context.service';
import { EnumDto } from '../../common/dto/enum.dto';

@Injectable()
export class StudentProgressService {
  constructor(
    @InjectRepository(StudentProgress)
    private readonly studentProgressRepository: Repository<StudentProgress>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(organizationId?: number): Promise<EnumDto[]> {
    if (!organizationId) {
      return [];
    }

    const data = await this.studentProgressRepository.find({
      where: {
        language: { id: this.languageContext.getID() },
        organization: { id: organizationId },
      },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.progress,
      display: item.progress,
    }));
  }
}
