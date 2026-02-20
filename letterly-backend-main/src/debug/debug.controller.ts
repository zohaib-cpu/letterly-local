import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { DebugService } from './debug.service';

@Controller('static/debug')
@ApiTags('Debug')
export class DebugController {
  constructor(private readonly debugService: DebugService) {}

  @Get()
  async debug() {
    return {
      message: 'Debug endpoint',
    };
  }
}
