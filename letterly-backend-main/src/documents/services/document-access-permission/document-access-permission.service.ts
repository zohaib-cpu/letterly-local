import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Repository } from 'typeorm';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { DOCUMENT_ACCESS_PERMISSION } from '../../constants/document-access-permission.constant';
import { DocumentAccessPermissionDto } from '../../dto/document-access-permission/document-access-permission.dto';
import { DocumentAccessPermission } from '../../entities/document-access-permission.entity';

@Injectable()
export class DocumentAccessPermissionService {
  constructor(
    @InjectRepository(DocumentAccessPermission)
    private readonly documentAccessPermissionRepository: Repository<DocumentAccessPermission>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentAccessPermissionDto>> {
    const queryBuilder =
      this.documentAccessPermissionRepository.createQueryBuilder(
        'documentAccessPermission',
      );

    queryBuilder
      .orderBy('documentAccessPermission.createdAt', pageOptionsDto.order)
      .where('documentAccessPermission.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentAccessPermissionDto,
      plainToInstance(DocumentAccessPermissionDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  // Validate is one of the allowed document access permissions
  validateDocumentAccessPermission(documentAccessPermission: number): void {
    if (
      !Object.values(DOCUMENT_ACCESS_PERMISSION).includes(
        documentAccessPermission,
      )
    ) {
      throw new BadRequestException('Invalid document access permission');
    }
  }
}
