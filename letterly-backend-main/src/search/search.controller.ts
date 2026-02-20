import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../organizations/decorators/organization.decorator';
import { User, UseUser } from '../user/decorators/user.decorator';
import { SearchService } from './search.service';
import { ApiPaginatedResponse } from '../common/decorators/api-paginated-response.decorator';
import { SearchResultDto } from './dto/search-result.dto';
import { UserReq } from '../auth/types/user-req.type';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';
import { PageDto } from '../common/dto/page.dto';
import { SearchDto } from './dto/search-query.dto';
import { getStaticUserId } from '../helpers/user';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Search')
@Controller('search')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('')
  @ApiOperation({ summary: 'Search for documents' })
  @ApiPaginatedResponse(SearchResultDto)
  async search(
    @User() user: UserReq,
    @Query() query: SearchDto,
    @Organization() organization: OrganizationDto,
  ): Promise<PageDto<SearchResultDto>> {
    return await this.searchService.search(
      getStaticUserId(user),
      user.userType,
      organization.id,
      query,
    );
  }
}
