import {
  ClassSerializerInterceptor,
  Controller,
  Post,
  RawBodyRequest,
  Req,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { ViralLoopsService } from '../services/viral-loops.service';

@ApiTags('Viral Loops Static')
@Controller('static/viral-loops')
@UseInterceptors(ClassSerializerInterceptor)
export class ViralLoopsStaticController {
  constructor(private readonly viralLoopsService: ViralLoopsService) {}

  @Post('webhooks/viral-loops')
  @ApiResponse({
    status: 200,
    description: 'Handle viral loops webhooks',
  })
  async handleViralLoopsWebhook(
    @Req() req: RawBodyRequest<Request>,
  ): Promise<void> {
    return await this.viralLoopsService.handleWebhook(req);
  }
}
