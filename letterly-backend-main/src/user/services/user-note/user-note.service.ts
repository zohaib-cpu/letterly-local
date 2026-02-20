import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { plainToInstance } from 'class-transformer';
import { UserNote } from '../../entities/user-note.entity';
import { UserNoteDto } from '../../dto/user-note.dto';
import { CreateUserNoteDto } from '../../dto/create-user-note.dto';
import { User } from '../../entities/user.entity';
import { UserService } from '../user/user.service';
import { UpdateUserNoteDto } from '../../dto/update-user-note.dto';

@Injectable()
export class UserNoteService {
  constructor(
    @InjectRepository(UserNote)
    private readonly userNoteRepository: Repository<UserNote>,
    private readonly userService: UserService,
  ) {}

  async findAll(
    userId: number,
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<UserNoteDto>> {
    const queryBuilder = this.userNoteRepository.createQueryBuilder('userNote');

    queryBuilder
      .orderBy('userNote.createdAt', pageOptionsDto.order)

      .innerJoinAndSelect('userNote.user', 'user')
      .innerJoinAndSelect('userNote.author', 'author')

      .where('userNote.user = :userId', { userId })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      UserNoteDto,
      plainToInstance(UserNoteDto, entities, {
        excludeExtraneousValues: false,
      }),
      pageMetaDto,
    );
  }

  async create(
    authorId: number,
    userNoteDto: CreateUserNoteDto,
  ): Promise<UserNoteDto> {
    const note = new UserNote();

    if (!(await this.userService.userExists(userNoteDto.userId))) {
      throw new NotFoundException('User not found');
    }

    if (!(await this.userService.userExists(authorId))) {
      throw new NotFoundException('Author not found');
    }

    note.user = { id: userNoteDto.userId } as User;
    note.author = { id: authorId } as User;

    note.title = userNoteDto.title;
    note.note = userNoteDto.note;

    return plainToInstance(
      UserNoteDto,
      await this.userNoteRepository.save(note),
    );
  }

  async update(
    id: number,
    authorId: number,
    userNoteDto: UpdateUserNoteDto,
  ): Promise<UserNoteDto> {
    const note = await this.userNoteRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!note) {
      throw new NotFoundException('User note not found');
    }

    if (note.author.id !== authorId) {
      throw new ForbiddenException('You are not allowed to update this note');
    }

    note.title = userNoteDto.title;
    note.note = userNoteDto.note;

    return plainToInstance(
      UserNoteDto,
      await this.userNoteRepository.save(note),
      { excludeExtraneousValues: true },
    );
  }

  async delete(id: number, authorId: number): Promise<void> {
    const note = await this.userNoteRepository.findOne({
      where: { id },
      relations: ['author'],
    });

    if (!note) {
      throw new NotFoundException('User note not found');
    }

    if (note.author.id !== authorId) {
      throw new ForbiddenException('You are not allowed to delete this note');
    }

    const data = await this.userNoteRepository.softDelete(id);

    if (data.affected === 0) {
      throw new NotFoundException(`User note with ID "${id}" not found`);
    }
  }
}
