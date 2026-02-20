import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { DocumentTagType } from '../../entities/document-tag-type.entity';
import { CreateDocumentTagTypeDto } from '../../dto/document-tag-type/create-document-tag-type.dto';
import { UpdateDocumentTagTypeDto } from '../../dto/document-tag-type/update-document-tag-type.dto';
import { DocumentTagTypeDto } from '../../dto/document-tag-type/document-tag-type.dto';
import { DocumentTagValue } from '../../entities/document-tag-value.entity';
import { PageDto } from '../../../common/dto/page.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
@Injectable()
export class DocumentTagTypeService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(DocumentTagType)
    private readonly documentTagTypeRepository: Repository<DocumentTagType>,
    @InjectRepository(DocumentTagValue)
    private readonly documentTagValueRepository: Repository<DocumentTagValue>,
  ) {}

  async findOne(id: number): Promise<DocumentTagTypeDto> {
    const documentTagType = await this.documentTagTypeRepository.findOne({
      where: { id },
      relations: [
        'language',
        'documentTagTypeScope',
        'attributeDataType',
        'keywordValue',
        'fieldType',
      ],
    });

    if (!documentTagType) {
      throw new NotFoundException('Document tag type not found');
    }

    return plainToInstance(DocumentTagTypeDto, documentTagType, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagTypeDto>> {
    const queryBuilder =
      this.documentTagTypeRepository.createQueryBuilder('documentTagType');

    queryBuilder
      .leftJoinAndSelect(
        'documentTagType.documentTagTypeScope',
        'documentTagTypeScope',
      )
      .leftJoinAndSelect(
        'documentTagType.attributeDataType',
        'attributeDataType',
      )
      .leftJoinAndSelect('documentTagType.keywordValue', 'keywordValue')
      .leftJoinAndSelect('documentTagType.fieldType', 'fieldType')
      .orderBy('documentTagType.id', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const entitiesWithArrayValues = await Promise.all(
      entities.map(async (documentTagType) => {
        if (documentTagType.arrayValue === false) {
          return documentTagType;
        }

        const arrayValues = await this.documentTagValueRepository.find({
          where: { documentTagType: { id: documentTagType.id } },
        });

        return { ...documentTagType, arrayValues };
      }),
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentTagTypeDto,
      plainToInstance(DocumentTagTypeDto, entitiesWithArrayValues, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async create(
    createDocumentTagTypeDto: CreateDocumentTagTypeDto,
  ): Promise<DocumentTagTypeDto> {
    const documentTagType = this.documentTagTypeRepository.create({
      code: createDocumentTagTypeDto.documentTagName
        .toUpperCase()
        .replace(/\s+/g, '_'),
      documentTagName: createDocumentTagTypeDto.documentTagName,
      arrayValue: createDocumentTagTypeDto.arrayValue,
      documentTagTypeScope: {
        id: createDocumentTagTypeDto.documentTagTypeScopeId,
      },
      attributeDataType: { id: createDocumentTagTypeDto.attributeDataTypeId },
      keywordValue: createDocumentTagTypeDto.keywordValueId
        ? { id: createDocumentTagTypeDto.keywordValueId }
        : null,
      fieldType: { id: createDocumentTagTypeDto.fieldTypeId },
      language: { id: this.languageContext.getID() },
      isRequired: createDocumentTagTypeDto.isRequired,
    });

    await this.documentTagTypeRepository.save(documentTagType);

    // Create array values if they exist
    if (
      createDocumentTagTypeDto.arrayValues &&
      createDocumentTagTypeDto.arrayValue
    ) {
      const arrayValues = createDocumentTagTypeDto.arrayValues.map(
        (value, index) => ({
          code: `${documentTagType.code}_${index + 1}`,
          documentTagValue: value.label,
          documentTagType,
          language: { id: this.languageContext.getID() },
        }),
      );

      await this.documentTagValueRepository.save(arrayValues);
    }

    return plainToInstance(
      DocumentTagTypeDto,
      {
        ...documentTagType,
        arrayValues: await this.documentTagValueRepository.find({
          where: { documentTagType: { id: documentTagType.id } },
        }),
      },
      { excludeExtraneousValues: true },
    );
  }

  async update(
    id: number,
    updateDocumentTagTypeDto: UpdateDocumentTagTypeDto,
  ): Promise<DocumentTagTypeDto> {
    const documentTagType = await this.documentTagTypeRepository.findOne({
      where: { id },
    });

    if (!documentTagType) {
      throw new NotFoundException('Document tag type not found');
    }

    const updatedDocumentTagType = await this.documentTagTypeRepository.save({
      ...documentTagType,
      documentTagName: updateDocumentTagTypeDto.documentTagName,
      arrayValue: updateDocumentTagTypeDto.arrayValue,
      documentTagTypeScope: {
        id: updateDocumentTagTypeDto.documentTagTypeScopeId,
      },
      attributeDataType: { id: updateDocumentTagTypeDto.attributeDataTypeId },
      keywordValue: updateDocumentTagTypeDto.keywordValueId
        ? { id: updateDocumentTagTypeDto.keywordValueId }
        : null,
      fieldType: { id: updateDocumentTagTypeDto.fieldTypeId },
      isRequired: updateDocumentTagTypeDto.isRequired,
    });

    // Handle array values update
    if (
      updateDocumentTagTypeDto.arrayValues &&
      updateDocumentTagTypeDto.arrayValue
    ) {
      const existingValues = await this.documentTagValueRepository.find({
        where: { documentTagType: { id } },
      });

      const valuesToUpdate = updateDocumentTagTypeDto.arrayValues.map(
        (value, index) => ({
          id: value.id, // Will be undefined for new values
          code: `${documentTagType.code}_${index + 1}`,
          documentTagValue: value.label,
          documentTagType: { id }, // Reference the tag type by ID
          language: { id: this.languageContext.getID() },
        }),
      );

      // Find values to remove (existing values not in the update)
      const valueIdsToKeep = valuesToUpdate
        .filter((v) => v.id)
        .map((v) => v.id);
      const valuesToRemove = existingValues.filter(
        (v) => !valueIdsToKeep.includes(v.id),
      );

      // Remove old values that aren't in the update
      if (valuesToRemove.length > 0) {
        await this.documentTagValueRepository.softDelete(
          valuesToRemove.map((v) => v.id),
        );
      }

      // Save updates and new values
      await this.documentTagValueRepository.save(valuesToUpdate);
    }

    // Fetch and return updated entity with its values
    return plainToInstance(
      DocumentTagTypeDto,
      {
        ...updatedDocumentTagType,
        arrayValues: await this.documentTagValueRepository.find({
          where: { documentTagType: { id }, deletedAt: null },
        }),
      },
      { excludeExtraneousValues: true },
    );
  }

  async delete(id: number): Promise<void> {
    const documentTagType = await this.documentTagTypeRepository.findOne({
      where: { id },
    });

    if (!documentTagType) {
      throw new NotFoundException('Document tag type not found');
    }

    await this.documentTagTypeRepository.softDelete({
      id,
    });
  }

  async findByIds(ids: number[]): Promise<DocumentTagTypeDto[]> {
    const documentTagTypes = await this.documentTagTypeRepository.find({
      where: {
        id: In(ids),
      },
      relations: [
        'language',
        'documentTagTypeScope',
        'attributeDataType',
        'keywordValue',
        'fieldType',
      ],
    });

    return plainToInstance(DocumentTagTypeDto, documentTagTypes, {
      excludeExtraneousValues: true,
    });
  }
}
