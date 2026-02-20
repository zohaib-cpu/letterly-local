import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentType } from '../../entities/document-type.entity';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { DocumentTypeDto } from '../../dto/document-type/document-type.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { plainToInstance } from 'class-transformer';
import { FileExtension } from '../../entities/file-extension.entity';

@Injectable()
export class DocumentTypeService {
  constructor(
    @InjectRepository(DocumentType)
    private readonly documentTypeRepository: Repository<DocumentType>,
    @InjectRepository(FileExtension)
    private readonly fileExtensionRepository: Repository<FileExtension>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findOne(id: number): Promise<DocumentTypeDto> {
    const documentType = await this.documentTypeRepository
      .createQueryBuilder('documentType')
      .where('documentType.id = :id', { id })
      .getOne();

    if (!documentType) {
      throw new NotFoundException(`Document type with ID "${id}" not found`);
    }

    return plainToInstance(DocumentTypeDto, documentType, {
      excludeExtraneousValues: true,
    });
  }

  async findByExtension(extension: string): Promise<DocumentTypeDto> {
    const documentType = await this.documentTypeRepository
      .createQueryBuilder('documentType')
      .leftJoinAndSelect('documentType.fileExtensions', 'fileExtensions')
      .where('fileExtensions.fileExtension = :extension', {
        extension,
      })
      .getOne();

    if (!documentType) {
      throw new NotFoundException(
        `Document type with extension "${extension}" not found`,
      );
    }

    return plainToInstance(DocumentTypeDto, documentType, {
      excludeExtraneousValues: true,
    });
  }

  async findOneByCode(code: string): Promise<DocumentTypeDto> {
    const documentType = await this.documentTypeRepository
      .createQueryBuilder('documentType')
      .where('documentType.code = :code', { code })
      .getOne();

    if (!documentType) {
      throw new NotFoundException(
        `Document type with code "${code}" not found`,
      );
    }

    return plainToInstance(DocumentTypeDto, documentType, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTypeDto>> {
    const queryBuilder =
      this.documentTypeRepository.createQueryBuilder('documentType');

    queryBuilder
      .orderBy('documentType.documentTypeName', pageOptionsDto.order)
      .where('documentType.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentTypeDto,
      plainToInstance(DocumentTypeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForUserType(userType: number): Promise<DocumentTypeDto[]> {
    const documentTypes = await this.documentTypeRepository.find({
      where: {
        fileExtensions: {
          userType: { id: userType },
        },
      },
      relations: ['fileExtensions'],
    });

    return plainToInstance(DocumentTypeDto, documentTypes, {
      excludeExtraneousValues: true,
    });
  }

  async getExtensionOfFile(
    file: Express.Multer.File,
  ): Promise<{ extension: string; documentTypeId: number }> {
    return await this.validateByExtension(file.originalname, file.mimetype);
  }

  async validateByExtension(
    fileName: string,
    mimeType: string,
  ): Promise<{ extension: string; documentTypeId: number }> {
    const extension = fileName.split('.').pop().toLowerCase();

    // Check if mime type matches the extension
    const mimeTypeMap = {
      'image/jpeg': ['jpg', 'jpeg'],
      'image/svg+xml': ['svg'],
      'image/png': ['png'],
      'application/pdf': ['pdf'],
      'application/msword': ['doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        ['docx'],
      'application/vnd.ms-powerpoint': ['ppt'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation':
        ['pptx'],
      'application/json': ['json'],
      'video/mp4': ['mp4'],
      'video/quicktime': ['mov'],
    };

    if (!mimeTypeMap[mimeType] || !mimeTypeMap[mimeType].includes(extension)) {
      throw new BadRequestException(
        'File extension does not match the mime type',
      );
    }

    const documentType = await this.findByExtension(extension);

    return { extension, documentTypeId: documentType.id };
  }
}
