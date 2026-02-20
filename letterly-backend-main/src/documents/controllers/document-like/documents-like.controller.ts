import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiHeader, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DocumentLikeService } from '../../services/document-like/document-like.service';
import { WordpressTokenGuard } from '../../../auth/guards/wordpress-token.guard';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Documents Likes')
@Controller('documents-likes')
@UseGuards(WordpressTokenGuard)
export class DocumentsLikeController {
  constructor(private readonly documentLikeService: DocumentLikeService) {}

  @Get(':documentId')
  @ApiOperation({ summary: 'Get document like summary' })
  @ApiResponse({
    status: 200,
    description: 'Returns document like summary',
  })
  @ApiHeader({
    name: 'x-wordpress-token',
    description: 'WordPress token',
    example: '1234567890',
  })
  async getLikeSummary(@Param('documentId') documentId: number) {
    try {
      return await this.documentLikeService.findOneByDocument(documentId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException('Document like summary not found');
      }
      throw error;
    }
  }

  @Post(':documentId/like')
  @ApiOperation({ summary: 'Like a document' })
  @ApiResponse({
    status: 200,
    description: 'Document liked successfully',
  })
  @ApiHeader({
    name: 'x-wordpress-token',
    description: 'WordPress token',
    example: '1234567890',
  })
  async likeDocument(@Param('documentId') documentId: number) {
    try {
      return await this.documentLikeService.upsert(documentId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException('Document not found');
      }
      throw error;
    }
  }
}
