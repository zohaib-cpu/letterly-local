import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  ClassSerializerInterceptor,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { BookmarkService } from '../services/bookmark.service';
import { CreateBookmarkDto } from '../dto/bookmark/create-bookmark.dto';
import { UpdateBookmarkDto } from '../dto/bookmark/update-bookmark.dto';
import { BookmarkDto } from '../dto/bookmark/bookmark.dto';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../user/dto/user.dto';
import { BookmarkSearchDto } from '../dto/bookmark/bookmark-search.dto';
import { ReorderBookmarksDto } from '../dto/bookmark/reorder-bookmarks.dto';
import { StatusDto } from '../../common/dto/status.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Bookmark')
@Controller('profile/bookmarks')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class BookmarkController {
  constructor(private readonly bookmarkService: BookmarkService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new bookmark' })
  @ApiResponse({
    status: 201,
    description: 'The bookmark has been successfully created.',
    type: BookmarkDto,
  })
  create(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() createBookmarkDto: CreateBookmarkDto,
  ): Promise<BookmarkDto> {
    return this.bookmarkService.create(organization, createBookmarkDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all bookmarks' })
  @ApiPaginatedResponse(BookmarkDto)
  findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: BookmarkSearchDto,
  ): Promise<PageDto<BookmarkDto>> {
    return this.bookmarkService.findAll(pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a bookmark by id' })
  @ApiResponse({
    status: 200,
    description: 'The found record',
    type: BookmarkDto,
  })
  findOne(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<BookmarkDto> {
    return this.bookmarkService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a bookmark' })
  @ApiResponse({
    status: 200,
    description: 'The bookmark has been successfully updated.',
    type: BookmarkDto,
  })
  update(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
    @Body() updateBookmarkDto: UpdateBookmarkDto,
  ): Promise<BookmarkDto> {
    return this.bookmarkService.update(organization, +id, updateBookmarkDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a bookmark' })
  @ApiResponse({
    status: 204,
    description: 'The bookmark has been successfully deleted.',
  })
  remove(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<void> {
    return this.bookmarkService.remove(+id);
  }

  @Post('reorder')
  @ApiOperation({ summary: 'Reorder bookmarks' })
  @ApiResponse({
    status: 200,
    description: 'The bookmarks have been successfully reordered.',
    type: StatusDto,
  })
  reorderBookmarks(
    @Body() reorderBookmarksDto: ReorderBookmarksDto,
  ): Promise<StatusDto> {
    return this.bookmarkService.updateOrder(reorderBookmarksDto);
  }
}
