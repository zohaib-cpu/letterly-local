import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { EnumDto } from '../../../common/dto/enum.dto';
import { ReadingDifficultyLevel } from '../../entities/reading-difficulty-level.entity';
import { LanguageContext } from '../../../languages/services/language-context.service';

@Injectable()
export class ReadingDifficultyLevelService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(ReadingDifficultyLevel)
    private readonly readingDifficultyLevelRepository: Repository<ReadingDifficultyLevel>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.readingDifficultyLevelRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.level.toString(),
      display:
        item.description.charAt(0) +
        item.description.slice(1).toLowerCase().replace(/_/g, ' '),
    }));
  }
}
