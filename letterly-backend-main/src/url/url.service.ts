import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Url } from './entities/url.entity';
import { CreateUrlDto } from './dto/create-url.dto';
import { plainToInstance } from 'class-transformer';
import { UrlDto } from './dto/url.dto';
import { generateRandomString } from '../helpers/string';

@Injectable()
export class UrlService {
  constructor(
    @InjectRepository(Url)
    private urlRepository: Repository<Url>,
  ) {}

  async create(createUrlDto: CreateUrlDto): Promise<UrlDto> {
    const url = this.urlRepository.create({
      ...createUrlDto,
      code: generateRandomString(8, { withNumbers: true }),
    });

    const savedUrl = await this.urlRepository.save(url);

    return plainToInstance(UrlDto, savedUrl, {
      excludeExtraneousValues: true,
    });
  }

  async findOne(code: string): Promise<UrlDto> {
    const url = await this.urlRepository.findOne({ where: { code } });

    if (!url) {
      throw new NotFoundException();
    }

    return plainToInstance(UrlDto, url, {
      excludeExtraneousValues: true,
    });
  }
}
