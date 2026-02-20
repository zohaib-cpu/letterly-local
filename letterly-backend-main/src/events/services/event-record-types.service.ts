import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { EventRecordType } from '../entities/event-record-type.entity';
import { EnumDto } from '../../common/dto/enum.dto';

@Injectable()
export class EventRecordTypeService {
  constructor(
    @InjectRepository(EventRecordType)
    private readonly eventRecordTypeRepository: Repository<EventRecordType>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.eventRecordTypeRepository.find({
      relations: ['eventActionType'],
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.eventActionType.action + ' ' + item.tableType,
    }));
  }
}
