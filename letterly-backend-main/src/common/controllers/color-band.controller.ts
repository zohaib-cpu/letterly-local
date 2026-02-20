import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ColorBandService } from '../services/color-band.service';
import { ColorBandDto } from '../dto/color-band.dto';
import { ApiPaginatedResponse } from '../decorators/api-paginated-response.decorator';
import { PageOptionsDto } from '../dto/page-options.dto';
import { PageDto } from '../dto/page.dto';

@ApiTags('Color Bands', 'Common')
@Controller('static/color-bands')
@UseInterceptors(ClassSerializerInterceptor)
export class ColorBandController {
  constructor(private readonly colorBandService: ColorBandService) {}

  @Get()
  @ApiOperation({ summary: 'Get all color bands' })
  @ApiPaginatedResponse(ColorBandDto)
  async findAll(
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<ColorBandDto>> {
    return this.colorBandService.findAll(pageOptionsDto);
  }
}
