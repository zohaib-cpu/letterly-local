import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClassType } from '../entities/class-type.entity';
import { LanguageContext } from '../../languages/services/language-context.service';
import { EnumDto } from '../../common/dto/enum.dto';

@Injectable()
export class ClassTypeService {
  constructor(
    @InjectRepository(ClassType)
    private classTypeRepository: Repository<ClassType>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(organizationId?: number): Promise<EnumDto[]> {
    if (!organizationId) {
      return [];
    }
    const data = await this.classTypeRepository.find({
      where: {
        language: { id: this.languageContext.getID() },
        ...(organizationId ? { organization: { id: organizationId } } : {}),
      },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.classType,
      name: item.classType,
      display: item.classType,
    }));
  }
}
