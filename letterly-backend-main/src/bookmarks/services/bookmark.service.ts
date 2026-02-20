import {
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Bookmark } from '../entities/bookmark.entity';
import { CreateBookmarkDto } from '../dto/bookmark/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/bookmark/update-bookmark.dto';
import { BookmarkDto } from '../dto/bookmark/bookmark.dto';
import { PageDto } from '../../common/dto/page.dto';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { UserContext } from '../../user/services/user/user-context.service';
import { plainToInstance } from 'class-transformer';
import { BookmarkSearchDto } from '../dto/bookmark/bookmark-search.dto';
import { UserLinkService } from '../../user/services/user-link/user-link.service';
import { BookmarkTypeService } from './bookmark-type.service';
import { ReorderBookmarksDto } from '../dto/bookmark/reorder-bookmarks.dto';
import { StatusDto } from '../../common/dto/status.dto';
import { BOOKMARK_TYPE } from '../constants/bookmark-type.constant';
import { Order } from '../../common/constants/order.constant';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { AssignmentService } from '../../assignments/services/assignment/assignment.service';

@Injectable()
export class BookmarkService {
  private readonly logger = new Logger(BookmarkService.name);

  constructor(
    @InjectRepository(Bookmark)
    private bookmarkRepository: Repository<Bookmark>,
    private readonly userContext: UserContext,
    private readonly userLinkService: UserLinkService,
    private readonly bookmarkTypeService: BookmarkTypeService,
    @Inject(forwardRef(() => AssignmentService))
    private readonly assignmentService: AssignmentService,
  ) {}

  async create(
    organization: OrganizationDto,
    createBookmarkDto: CreateBookmarkDto,
  ): Promise<BookmarkDto> {
    let bookmarkFolder = undefined;

    if (createBookmarkDto.bookmarkFolder) {
      bookmarkFolder = await this.bookmarkRepository.findOne({
        relations: ['bookmarkType'],
        where: {
          id: Number(createBookmarkDto.bookmarkFolder),
          user: { id: this.userContext.getID(true) },
          bookmarkType: { code: createBookmarkDto.bookmarkType.code },
        },
      });
    }

    if (createBookmarkDto.bookmarkRelationId) {
      await this.canRelationBeAdded(
        organization,
        Number(createBookmarkDto.bookmarkType),
        this.userContext.getID(true),
        createBookmarkDto.bookmarkRelationId,
      );
    }

    const bookmark = this.bookmarkRepository.create({
      ...createBookmarkDto,
      user: { id: this.userContext.getID(true) },
      ...(bookmarkFolder && {
        bookmarkFolder: { id: bookmarkFolder.id },
      }),
    });

    await this.bookmarkRepository.save(bookmark);

    return plainToInstance(BookmarkDto, bookmark, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(
    pageOptionsDto: BookmarkSearchDto,
  ): Promise<PageDto<BookmarkDto>> {
    const queryBuilder = this.bookmarkRepository.createQueryBuilder('bookmark');

    queryBuilder
      .where('bookmark.user.id = :userId', {
        userId: this.userContext.getID(true),
      })
      .innerJoinAndSelect('bookmark.bookmarkType', 'bookmarkType')
      .orderBy('bookmark.order', pageOptionsDto.order)
      .addOrderBy('bookmark.bookmarkName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.bookmarkFolder) {
      queryBuilder
        .andWhere('bookmark.bookmarkFolderId = :bookmarkFolder', {
          bookmarkFolder: pageOptionsDto.bookmarkFolder,
        })
        .leftJoin('bookmark.bookmarkFolder', 'bookmarkFolder')
        .andWhere('bookmarkFolder.user.id = :userId');
    } else {
      queryBuilder.andWhere('bookmark.bookmarkFolderId IS NULL');
    }

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('bookmark.bookmarkName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const bookmarksWithChildren = await this.addChildrenRecursively(
      entities,
      pageOptionsDto.order,
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      BookmarkDto,
      plainToInstance(BookmarkDto, bookmarksWithChildren, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  private async addChildrenRecursively(
    bookmarks: Bookmark[],
    order: Order = Order.ASC,
  ): Promise<Bookmark[]> {
    for (const bookmark of bookmarks) {
      if (bookmark.bookmarkType.code === BOOKMARK_TYPE.FOLDER) {
        const children = await this.bookmarkRepository.find({
          where: {
            bookmarkFolder: {
              id: bookmark.id,
              bookmarkType: { code: BOOKMARK_TYPE.FOLDER },
            },
          },
          order: {
            order: order,
            bookmarkName: order,
          },
          relations: ['bookmarkType'],
        });

        if (children.length > 0) {
          bookmark.bookmarks = await this.addChildrenRecursively(
            children,
            order,
          );
        }
      }
    }
    return bookmarks;
  }

  async findOne(id: number): Promise<BookmarkDto> {
    const queryBuilder = this.bookmarkRepository
      .createQueryBuilder('bookmark')
      .where('bookmark.id = :id', { id })
      .innerJoinAndSelect('bookmark.bookmarkType', 'bookmarkType')
      .leftJoinAndSelect('bookmark.bookmarks', 'bookmarks')
      .leftJoinAndSelect('bookmarks.bookmarkType', 'nestedBookmarkType')
      .andWhere('bookmark.user.id = :userId', {
        userId: this.userContext.getID(true),
      });

    const bookmark = await queryBuilder.getOne();

    if (!bookmark) {
      throw new NotFoundException(`Bookmark with ID "${id}" not found`);
    }

    return plainToInstance(BookmarkDto, bookmark, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    organization: OrganizationDto,
    id: number,
    updateBookmarkDto: UpdateBookmarkDto,
  ): Promise<BookmarkDto> {
    let bookmarkFolder = undefined;

    if (updateBookmarkDto.bookmarkFolder) {
      bookmarkFolder = await this.bookmarkRepository.findOne({
        relations: ['bookmarkType'],
        where: {
          id: Number(updateBookmarkDto.bookmarkFolder),
          user: { id: this.userContext.getID(true) },
          bookmarkType: { code: updateBookmarkDto.bookmarkType.code },
        },
      });
    }

    if (updateBookmarkDto.bookmarkRelationId) {
      await this.canRelationBeAdded(
        organization,
        Number(updateBookmarkDto.bookmarkType),
        this.userContext.getID(true),
        updateBookmarkDto.bookmarkRelationId,
      );
    }

    const queryBuilder = this.bookmarkRepository
      .createQueryBuilder('bookmark')
      .where('bookmark.id = :id', { id })
      .andWhere('bookmark.user.id = :userId', {
        userId: this.userContext.getID(true),
      });

    const bookmark = await queryBuilder.getOne();

    if (!bookmark) {
      throw new NotFoundException(`Bookmark with ID "${id}" not found`);
    }

    Object.assign(bookmark, {
      ...updateBookmarkDto,
      ...(bookmarkFolder && {
        bookmarkFolder: { id: bookmarkFolder.id },
      }),
    });

    await this.bookmarkRepository.save(bookmark);

    return plainToInstance(BookmarkDto, bookmark, {
      excludeExtraneousValues: true,
    });
  }

  async updateOrder(
    reorderBookmarksDto: ReorderBookmarksDto,
  ): Promise<StatusDto> {
    await this.bookmarkRepository.manager.transaction(
      async (transactionalEntityManager) => {
        for (const bookmarkOrder of reorderBookmarksDto.bookmarks) {
          const bookmark = await transactionalEntityManager.findOne(Bookmark, {
            where: {
              id: bookmarkOrder.id,
              user: { id: this.userContext.getID(true) },
            },
          });

          if (bookmark) {
            bookmark.order = bookmarkOrder.order;
            await transactionalEntityManager.save(Bookmark, bookmark);
          }
        }
      },
    );

    return { status: true };
  }

  async remove(id: number): Promise<void> {
    const queryBuilder = this.bookmarkRepository
      .createQueryBuilder('bookmark')
      .innerJoin('bookmark.user', 'user')
      .where('bookmark.id = :id', { id })
      .andWhere('user.id = :userId', {
        userId: this.userContext.getID(true),
      });

    const result = await queryBuilder.delete().execute();

    if (result.affected === 0) {
      this.logger.warn(`Bookmark with ID "${id}" not found`);
    }
  }

  async canRelationBeAdded(
    organization: OrganizationDto,
    typeId: number,
    userId: number,
    relationId: number,
  ): Promise<boolean> {
    const type = await this.bookmarkTypeService.findOne(typeId);

    if (!type) {
      throw new NotFoundException(
        `Bookmark type with ID "${typeId}" not found`,
      );
    }

    if (type.code === BOOKMARK_TYPE.ASSIGNMENT) {
      await this.assignmentService.canUserAccessAssignment(
        organization,
        userId,
        relationId,
        type.id,
      );
    } else {
      const userLink = await this.userLinkService.userCanPerformBookmarkAction(
        type.code,
        userId,
        relationId,
      );

      if (!userLink) {
        throw new ForbiddenException(
          'User is not allowed to perform this action (#3)',
        );
      }

      return userLink;
    }
  }

  async findOneForAssignment(
    userId: number,
    relationId: number,
  ): Promise<number | null> {
    const data = await this.bookmarkRepository.findOne({
      where: {
        user: { id: userId },
        bookmarkRelationId: relationId,
        bookmarkType: { code: BOOKMARK_TYPE.ASSIGNMENT },
      },
    });

    return data?.id || null;
  }
}
