import {
  Body,
  Controller,
  ForbiddenException,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { UserReq } from '../auth/types/user-req.type';
import { QueryResultDto } from './dto/query-result.dto';
import { RunQueryDto } from './dto/run-query.dto';
import { SchemaInfoDto } from './dto/schema-info.dto';
import { SqlGuard } from './sql.guard';
import { SqlService } from './sql.service';

@Controller('sql')
@UseGuards(JwtGuard, SqlGuard)
@ApiExcludeController()
export class SqlController {
  constructor(private readonly sqlService: SqlService) {}

  @Post('run')
  @HttpCode(HttpStatus.OK)
  async runQuery(
    @Body() runQueryDto: RunQueryDto,
    @Request() req: { user: UserReq },
  ): Promise<QueryResultDto> {
    if (process.env.NODE_ENV === 'production') {
      throw new ForbiddenException(
        'SQL interface is not available in production',
      );
    }
    return this.sqlService.runQuery(runQueryDto, req.user.id.toString());
  }

  @Get('schema')
  async getSchema(): Promise<SchemaInfoDto> {
    if (process.env.NODE_ENV === 'production') {
      throw new ForbiddenException(
        'SQL interface is not available in production',
      );
    }
    return this.sqlService.getSchema();
  }

  @Get('samples')
  async getSampleQueries() {
    if (process.env.NODE_ENV === 'production') {
      throw new ForbiddenException(
        'SQL interface is not available in production',
      );
    }
    return this.sqlService.getSampleQueries();
  }
}
