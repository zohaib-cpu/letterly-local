import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Program } from '../../programs/entities/program.entity';
import { plainToInstance } from 'class-transformer';
import { SspProgramDto } from './dto/program.dto';
import { SearchProgramDto } from './dto/search-program.dto';

@Injectable()
export class SspProgramsService {
  constructor(
    @InjectRepository(Program)
    private readonly programRepository: Repository<Program>,
  ) {}

  async findAll(searchDto: SearchProgramDto): Promise<SspProgramDto[]> {
    const { search, organizationId } = searchDto;

    const programs = await this.programRepository.find({
      where: {
        deletedAt: null,
        ...(search ? { programName: ILike(`%${search}%`) } : {}),
        organization: {
          id: organizationId || 1,
        },
        purchasable: true,
      },
      select: {
        id: true,
        programName: true,
        costUSD: true,
        subscription: true,
        subscriptionFrom: true,
        subscriptionTo: true,
        order: true,
      },
      order: {
        order: 'ASC',
        createdAt: 'DESC',
      },
    });

    return plainToInstance(SspProgramDto, programs, {
      excludeExtraneousValues: true,
    });
  }
}
