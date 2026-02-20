import {
  Injectable,
  NotFoundException,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryRunner, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { DocumentTag } from '../../entities/document-tag.entity';
import { CreateDocumentTagDto } from './../../dto/document-tag/create-document-tag.dto';
import { UpdateDocumentTagDto } from './../../dto/document-tag/update-document-tag.dto';
import { DocumentTagDto } from './../../dto/document-tag/document-tag.dto';
import { DOCUMENT_LINK_ID_TYPE } from '../../constants/document-link-id-type.constant';
import { Submission } from '../../../assignments/entities/submission.entity';
import { Assignment } from '../../../assignments/entities/assignment.entity';
import { DOCUMENT_TAG_FIELD_TYPE } from '../../constants/document-tag-field-type.constant';
import { DOCUMENT_TAG_KEYWORD_TYPE } from '../../constants/document-tag-keyword-type.constant';
import { USER_LINK_TYPE } from '../../../user/constants/user-link-type.constant';
import { DocumentService } from '../document/document.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
@Injectable()
export class DocumentTagService {
  constructor(
    @InjectRepository(DocumentTag)
    private readonly documentTagRepository: Repository<DocumentTag>,
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
  ) {}

  async create(
    createDocumentTagDto: CreateDocumentTagDto,
    queryRunner?: QueryRunner,
  ): Promise<DocumentTagDto> {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.documentTagRepository.manager.connection.createQueryRunner(
          'master',
        );
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const documentTagEntity = this.documentTagRepository.create({
        ownerId: createDocumentTagDto.ownerId,
        documentTagType: { id: createDocumentTagDto.documentTagTypeId },
        documentLinkIdType: { id: createDocumentTagDto.documentLinkIdTypeId },
        user: { id: createDocumentTagDto.userId },
        metaDataValue: createDocumentTagDto.metaDataValue,
      });

      const savedDocumentTag = await queryRunner.manager.save(
        DocumentTag,
        documentTagEntity,
      );

      // Commit the transaction
      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return plainToInstance(DocumentTagDto, savedDocumentTag, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async findOne(documentTagId: number): Promise<DocumentTagDto> {
    const documentTag = await this.documentTagRepository.findOne({
      where: {
        id: documentTagId,
      },
      relations: ['documentTagType', 'documentLinkIdType', 'user'],
    });

    if (!documentTag) {
      throw new NotFoundException('Document tag not found');
    }

    return plainToInstance(DocumentTagDto, documentTag);
  }

  async findAllByOwner(
    organization: OrganizationDto,
    ownerId: number,
    documentLinkIdTypeId: number,
  ): Promise<DocumentTagDto[]> {
    let ownerIdToUse = ownerId;
    const isSubmission =
      documentLinkIdTypeId === DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT;

    if (isSubmission) {
      const documentId =
        await this.documentService.getDocumentIdForSubmission(ownerId);

      ownerIdToUse = documentId;
    }

    // First attempt with the provided document link type
    const documentTags = ownerIdToUse
      ? await this.documentTagRepository.find({
          where: {
            ownerId: ownerIdToUse,
            documentLinkIdType: {
              id: documentLinkIdTypeId,
            },
          },
          relations: [
            'documentTagType',
            'documentTagType.keywordValue',
            'documentTagType.fieldType',
            'documentTagType.attributeDataType',
            'documentTagType.documentTagTypeScope',
            'documentLinkIdType',
            'user',
          ],
        })
      : [];

    if (documentTags.length) {
      const processedTags = await this.processDocumentTags(
        documentTags,
        isSubmission ? ownerId : undefined,
        isSubmission ? undefined : ownerId,
        organization,
      );
      return plainToInstance(DocumentTagDto, processedTags, {
        excludeExtraneousValues: true,
      });
    }

    // If no records found and the type is 'submission', try finding assignment records
    if (isSubmission) {
      const submission = await this.submissionRepository.findOne({
        where: { id: ownerId },
        select: ['assignment'],
        relations: ['assignment'],
      });

      if (submission?.assignment) {
        const assignmentDocumentTags = await this.documentTagRepository.find({
          where: {
            ownerId: submission.assignment.id,
            documentLinkIdType: {
              id: DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
            },
          },
          relations: [
            'documentTagType',
            'documentTagType.keywordValue',
            'documentTagType.fieldType',
            'documentTagType.attributeDataType',
            'documentTagType.documentTagTypeScope',
            'documentLinkIdType',
            'user',
          ],
        });

        const processedTags = await this.processDocumentTags(
          assignmentDocumentTags,
          ownerId,
          submission.assignment.id,
          organization,
        );

        return plainToInstance(DocumentTagDto, processedTags, {
          excludeExtraneousValues: true,
        });
      }

      throw new NotFoundException('Document tags not found');
    }

    return plainToInstance(DocumentTagDto, documentTags, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    documentTagId: number,
    updateDocumentTagDto: UpdateDocumentTagDto,
    queryRunner?: QueryRunner,
  ): Promise<DocumentTagDto> {
    const documentTag = await this.documentTagRepository.findOne({
      where: {
        id: documentTagId,
      },
    });

    if (!documentTag) {
      throw new NotFoundException('Document tag not found');
    }

    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.documentTagRepository.manager.connection.createQueryRunner(
          'master',
        );
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const updatedDocumentTag = await queryRunner.manager.save(DocumentTag, {
        ...documentTag,
        ...updateDocumentTagDto,
      });

      // Commit the transaction
      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return plainToInstance(DocumentTagDto, updatedDocumentTag);
    } catch (error) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async delete(documentTagId: number): Promise<void> {
    const documentTag = await this.documentTagRepository.findOne({
      where: {
        id: documentTagId,
      },
    });

    if (!documentTag) {
      throw new NotFoundException('Document tag not found');
    }

    await this.documentTagRepository.softDelete(documentTagId);
  }

  formatDocumentTagMetaDataValue(
    metaDataValue: any,
    fieldTypeId: number,
  ): string {
    switch (Number(fieldTypeId)) {
      case DOCUMENT_TAG_FIELD_TYPE.SELECT:
        return metaDataValue;
      default:
        return metaDataValue;
    }
  }

  private async processDocumentTags(
    tags: DocumentTagDto[],
    submissionId?: number,
    assignmentId?: number,
    organization?: OrganizationDto,
  ): Promise<DocumentTagDto[]> {
    let submission: Submission | null = null;
    let assignment: Assignment | null = null;
    let linkedCoach = null;

    if (submissionId) {
      submission = await this.submissionRepository.findOne({
        where: { id: submissionId },
        select: ['submissionAt', 'id'],
        relations: [
          'assignment',
          'student',
          'assignment.classTopic',
          'assignment.classTopic.organization',
          'assignment.classTopic.coach',
          'assignment.classTopic.class',
          'assignment.classTopic.class.coach',
        ],
      });

      if (submission?.student?.id) {
        const linkedCoachQuery = await this.submissionRepository
          .createQueryBuilder()
          .select('linkedCoach')
          .from('user', 'linkedCoach')
          .innerJoin(
            'user_link',
            'userLink',
            'userLink.toId = linkedCoach.id AND userLink.fromId = :studentId AND userLink.userLinkTypeId = :userLinkTypeId',
            {
              studentId: submission.student.id,
              userLinkTypeId: USER_LINK_TYPE.STUDENT_COACH,
            },
          )
          .getOne();
        linkedCoach = linkedCoachQuery;
      }

      assignment = submission?.assignment;
    }

    if (assignmentId) {
      assignment = await this.assignmentRepository.findOne({
        where: { id: assignmentId },
        relations: [
          'classTopic',
          'classTopic.class',
          'classTopic.organization',
        ],
      });
    }

    return Promise.all(
      tags.map(async (tag) => {
        if (!tag.documentTagType?.keywordValue?.id) {
          const fieldType = tag.documentTagType?.fieldType?.id;

          switch (Number(fieldType)) {
            case DOCUMENT_TAG_FIELD_TYPE.IMAGE:
              if (
                tag.metaDataValue !== null &&
                tag.metaDataValue !== undefined &&
                !isNaN(Number(tag.metaDataValue))
              ) {
                const document = await this.documentService.findOne(
                  organization,
                  Number(tag.metaDataValue),
                );
                tag.metaDataFile = document;
              }
              break;
          }

          return tag;
        }

        const keywordType = tag.documentTagType.keywordValue.id;

        switch (Number(keywordType)) {
          case DOCUMENT_TAG_KEYWORD_TYPE.COACH_ID:
            if (submission) {
              const coach =
                assignment?.classTopic?.coach ||
                assignment?.classTopic?.class?.coach ||
                linkedCoach;
              tag.metaDataValue = coach?.id
                ? String(coach.id)
                : tag.metaDataValue;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.COACH_NAME:
            if (submission) {
              const coach =
                assignment?.classTopic?.coach ||
                assignment?.classTopic?.class?.coach ||
                linkedCoach;
              tag.metaDataValue = coach
                ? `${coach.firstName} ${coach.lastName}`
                : tag.metaDataValue;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.SUBMISSION_ID:
            if (submission) {
              tag.metaDataValue = String(submission?.id);
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.SUBMISSION_TITLE:
            if (submission) {
              tag.metaDataValue = assignment?.assignmentName;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.AUTHOR_ID:
            if (submission) {
              tag.metaDataValue = String(submission?.student?.id);
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.AUTHOR_NAME:
            if (submission) {
              tag.metaDataValue = submission?.student?.fullUserName;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.ORGANIZATION_ID:
            if (assignment) {
              tag.metaDataValue = String(
                assignment?.classTopic?.organization?.id,
              );
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.ORGANIZATION_NAME:
            if (assignment) {
              tag.metaDataValue =
                assignment?.classTopic?.organization?.organizationName;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.DOCUMENT_ID:
            if (submission) {
              // TODO: Implement document id by link relation to submission
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.ASSIGNMENT_ID:
            if (assignment) {
              tag.metaDataValue = String(assignment.id);
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.ASSIGNMENT_TITLE:
            if (assignment) {
              tag.metaDataValue = assignment.assignmentName;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.LESSON_ID:
            if (assignment?.classTopic) {
              tag.metaDataValue = String(assignment.classTopic.id);
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.LESSON_NAME:
            if (assignment?.classTopic) {
              tag.metaDataValue = assignment.classTopic.title;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.CLASS_ID:
            if (assignment?.classTopic?.class) {
              tag.metaDataValue = String(assignment.classTopic.class.id);
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.CLASS_NAME:
            if (assignment?.classTopic?.class) {
              tag.metaDataValue = assignment.classTopic.class.className;
            }
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.PUBLISH_DATETIME:
            tag.metaDataValue = '';
            break;
          case DOCUMENT_TAG_KEYWORD_TYPE.WEEK_NUMBER:
            if (assignment?.classTopic?.class?.startAt) {
              const startDate = new Date(assignment.classTopic.class.startAt);

              // Get the week number of the year (1-52)
              const weekNumber = Math.ceil(
                (startDate.getTime() -
                  new Date(startDate.getFullYear(), 0, 1).getTime()) /
                  (7 * 24 * 60 * 60 * 1000),
              );
              tag.metaDataValue = String(weekNumber);
            }
            break;
        }

        return tag;
      }),
    );
  }
}
