import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, ILike, Raw, Repository } from 'typeorm';
import { AuthEvent } from './entities/auth-event.entity';
import { OnEvent } from '@nestjs/event-emitter';

@Injectable()
export class AuthEventsService {
  constructor(
    @InjectRepository(AuthEvent)
    private readonly authEventsRepository: Repository<AuthEvent>,
  ) {}

  @OnEvent('auth.event')
  async create(payload: {
    event: string;
    organization?: string;
    user?: string;
    data?: Record<string, string> | null;
  }): Promise<AuthEvent> {
    return await this.authEventsRepository.save(payload);
  }

  async findAll(
    organization?: string,
    user?: string,
    event?: string,
    data?: string,
    dateFrom?: Date,
    dateTo: Date = new Date(),
  ): Promise<AuthEvent[]> {
    const defaultDateFrom = new Date(dateTo.getTime() - 24 * 60 * 60 * 1000);

    const utcDateFrom = dateFrom
      ? new Date(dateFrom.toISOString())
      : new Date(defaultDateFrom.toISOString());
    const utcDateTo = new Date(dateTo.toISOString());

    const whereConditions: any = {
      ...(organization ? { organization: ILike(`%${organization}%`) } : {}),
      ...(user ? { user: ILike(`%${user}%`) } : {}),
      ...(event ? { event: ILike(`%${event}%`) } : {}),
      createdAt: Between(utcDateFrom, utcDateTo),
    };

    if (data) {
      whereConditions.data = Raw(
        () => `EXISTS (
          SELECT 1 
          FROM jsonb_each_text("data") as t(key, value) 
          WHERE value ILIKE :searchPattern OR key ILIKE :searchPattern
        )`,
        { searchPattern: `%${data}%` },
      );
    }

    const rows = await this.authEventsRepository.find({
      where: whereConditions,
      order: {
        createdAt: 'ASC',
      },
    });

    // Group events by uid if it exists in data
    const groupedEvents = rows.reduce(
      (acc, event) => {
        if (event.data?.uid) {
          if (!acc[event.data.uid]) {
            acc[event.data.uid] = [];
          }
          acc[event.data.uid].push(event);
        } else {
          if (!acc['no-uid']) {
            acc['no-uid'] = [];
          }
          acc['no-uid'].push(event);
        }
        return acc;
      },
      {} as Record<string, AuthEvent[]>,
    );

    // Sort events within each group by step
    Object.keys(groupedEvents).forEach((key) => {
      groupedEvents[key].sort((a, b) => {
        const stepA = a.data?.step ? parseInt(a.data.step) : 0;
        const stepB = b.data?.step ? parseInt(b.data.step) : 0;
        return stepA - stepB;
      });
    });

    // Flatten the grouped events back into an array
    return Object.values(groupedEvents).flat();
  }
}
