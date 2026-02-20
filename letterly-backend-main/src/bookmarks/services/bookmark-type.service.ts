import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookmarkType } from '../entities/bookmark-type.entity';
import { BookmarkTypeDto } from '../dto/bookmark-type/bookmark-type.dto';
import { LanguageContext } from '../../languages/services/language-context.service';
import { plainToInstance } from 'class-transformer';
import { EnumDto } from '../../common/dto/enum.dto';

@Injectable()
export class BookmarkTypeService {
  constructor(
    @InjectRepository(BookmarkType)
    private readonly bookmarkTypeRepository: Repository<BookmarkType>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.bookmarkTypeRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.bookmarkType,
      display: item.bookmarkType,
    }));
  }

  async findOne(id: number): Promise<BookmarkTypeDto> {
    const bookmarkType = await this.bookmarkTypeRepository.findOne({
      where: { id: id },
    });

    if (!bookmarkType) {
      throw new NotFoundException(`Bookmark type with ID "${id}" not found`);
    }

    return plainToInstance(BookmarkTypeDto, bookmarkType, {
      excludeExtraneousValues: true,
    });
  }
}
