import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Res,
  Req,
  Query,
} from '@nestjs/common';
import { UrlService } from './url.service';
import {
  ApiHeader,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UrlDto } from './dto/url.dto';
import { CreateUrlDto } from './dto/create-url.dto';
import { UrlException } from './exceptions/urlException.exception';
import { Response } from 'express';

@Controller('url')
@ApiTags('URL shortener')
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Get(':code')
  @ApiParam({ name: 'code', type: String, description: 'The code of the url' })
  @ApiQuery({
    name: 'c',
    type: 'string',
    description:
      'Custom query param to be added to the url as confirmationCode',
  })
  @ApiOperation({ summary: 'Get an url' })
  async findAttributeById(
    @Param('code') code: string,
    @Query('c') c: string = null,
    @Res() res: Response,
  ) {
    try {
      const data = await this.urlService.findOne(code);

      const url = new URL(data.url);

      if (c) {
        url.searchParams.set('confirmationCode', c);
      }

      res.redirect(url.toString());
    } catch (error) {
      throw new UrlException('Url not found');
    }
  }

  @Post()
  @ApiOperation({ summary: 'Create an url' })
  @ApiHeader({
    name: 'x-token',
    description: 'The token of the client',
    required: true,
    example: process.env.SWAGGER_PASSWORD,
  })
  @ApiResponse({
    status: 201,
    description: 'Url',
    type: UrlDto,
  })
  async createUrl(@Body() createUrlDto: CreateUrlDto, @Req() request: Request) {
    try {
      const headers = request.headers;

      if (
        !headers['x-token'] ||
        headers['x-token'] !== process.env.SWAGGER_PASSWORD
      ) {
        throw new UrlException('URL Shortener: Token is empty or invalid');
      }

      return await this.urlService.create(createUrlDto);
    } catch (error) {
      throw new UrlException(error.message);
    }
  }
}
