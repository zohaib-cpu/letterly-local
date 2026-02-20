import { Controller, Get, Query } from '@nestjs/common';
import { UseOrganization } from '../../../organizations/decorators/organization.decorator';
import { UserTypeService } from '../../services/user-type/user-type.service';
import { UserTypeDto } from '../../dto/user-type.dto';
import { ApiOperation } from '@nestjs/swagger';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { GetUserTypesDto } from '../../dto/get-user-types.dto';
import { PageDto } from '../../../common/dto/page.dto';

@Controller('static/users/types')
@UseOrganization()
export class UserTypeController {
  constructor(private readonly userTypeService: UserTypeService) {}

  @Get()
  @ApiOperation({ summary: 'List of supported user types' })
  @ApiPaginatedResponse(UserTypeDto)
  async getSupportedLanguages(
    @Query() getUserTypesDto: GetUserTypesDto,
  ): Promise<PageDto<UserTypeDto>> {
    return this.userTypeService.findAll(getUserTypesDto);
  }
}
