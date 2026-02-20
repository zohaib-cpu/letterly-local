import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
import { UserReq } from 'src/auth/types/user-req.type';
import { PageDto } from 'src/common/dto/page.dto';
import {
  Organization,
  UseOrganization,
} from 'src/organizations/decorators/organization.decorator';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { ApplyPromoCodeDto } from 'src/payments/dto/apply-promo-code.dto';
import { PromoCodesService } from 'src/payments/services/promo-codes.service';
import { User, UseUser } from 'src/user/decorators/user.decorator';
import { UserCourseDto } from 'src/user/dto/user-course.dto';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { CreatePromoCodeDto } from '../dto/create-promo-code.dto';
import { PromoCodeExtendedDto } from '../dto/promo-code-extended.dto';
import { PromoCodeFetchDto } from '../dto/promo-code-fetch.dto';
import { UpdatePromoCodeDto } from '../dto/update-promo-code.dto';

@ApiTags('Promo Codes')
@Controller('promo-codes')
@UseInterceptors(ClassSerializerInterceptor)
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class PromoCodesController {
  constructor(private readonly promoCodesService: PromoCodesService) {}

  @Post()
  @ApiOperation({ summary: 'Apply promo code to unpaid user courses' })
  @ApiResponse({
    status: 201,
    description: 'The promo code has been applied successfully.',
    type: PageDto<UserCourseDto>,
  })
  async applyPromoCode(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Body() applyPromoCodeDto: ApplyPromoCodeDto,
  ): Promise<PageDto<UserCourseDto>> {
    return this.promoCodesService.applyPromoCode(
      organization,
      user,
      applyPromoCodeDto,
    );
  }

  @Delete()
  @ApiOperation({ summary: 'Remove promo code from unpaid user courses' })
  @ApiResponse({
    status: 200,
    description: 'The promo code has been removed successfully.',
    type: PageDto<UserCourseDto>,
  })
  async deletePromoCode(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
  ): Promise<PageDto<UserCourseDto>> {
    return this.promoCodesService.deletePromoCode(organization, user);
  }

  // Admin
  @Get('management/promo-codes')
  @ApiOperation({ summary: 'Get all promo codes' })
  @ApiPaginatedResponse(PromoCodeExtendedDto)
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async findAll(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PromoCodeFetchDto,
  ): Promise<PageDto<PromoCodeExtendedDto>> {
    return await this.promoCodesService.findAll(organization, pageOptionsDto);
  }

  @Get('management/:id')
  @ApiOperation({ summary: 'Get a promo code' })
  @ApiResponse({
    status: 200,
    description: 'Promo code',
    type: PromoCodeExtendedDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async findOne(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
  ) {
    return await this.promoCodesService.findOne(organization, id);
  }

  @Post('management')
  @ApiOperation({ summary: 'Create a promo code' })
  @ApiResponse({
    status: 201,
    description: 'Promo code',
    type: PromoCodeExtendedDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async create(
    @Organization() organization: OrganizationDto,
    @Body() createPromoCodeDto: CreatePromoCodeDto,
  ) {
    return await this.promoCodesService.create(
      organization,
      createPromoCodeDto,
    );
  }

  @Patch('management/:id')
  @ApiOperation({ summary: 'Update a promo code' })
  @ApiResponse({
    status: 200,
    description: 'Promo code',
    type: PromoCodeExtendedDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async update(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
    @Body() updatePromoCodeDto: UpdatePromoCodeDto,
  ) {
    return await this.promoCodesService.update(
      organization,
      id,
      updatePromoCodeDto,
    );
  }

  @Delete('management/:id')
  @ApiOperation({ summary: 'Delete a promo code' })
  @ApiResponse({
    status: 204,
    description: 'Promo code',
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async delete(@Param('id') id: number) {
    return await this.promoCodesService.remove(id);
  }
}
