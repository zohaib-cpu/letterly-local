import {
  forwardRef,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, In, Repository } from 'typeorm';
import { OnEvent } from '@nestjs/event-emitter';
import { Logger } from '@nestjs/common';
import { Classes } from '../entities/classes.entity';
import { ClassTopic } from '../entities/class-topic.entity';
import { Assignment } from '../../assignments/entities/assignment.entity';
import { DocumentLink } from '../../documents/entities/document-link.entity';
import { Document } from '../../documents/entities/document.entity';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { AwsS3Service } from '../../aws/services/s3.service';
import { DOCUMENT_LINK_ID_TYPE } from '../../documents/constants/document-link-id-type.constant';
import { generateRandomString } from '../../helpers/string';
import { DocumentBucket } from '../../documents/entities/document-bucket.entity';
import { DOCUMENT_TYPE } from '../../documents/constants/document-type.constant';
import { DocumentService } from '../../documents/services/document/document.service';
import { MuxService } from '../../mux/mux.service';
import { KnowledgePointOwner } from '../../assignments/entities/knowledge-point-owner.entity';
import { AssignmentStatus } from '../../assignments/entities/assignment-status.entity';
import { SUBMISSION_STATUS_TYPE } from '../../assignments/constants/submission-status-type.constant';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../assignments/constants/assignment-overall-status-type.constant';
@Injectable()
export class ClassClonerService {
  private readonly logger = new Logger(ClassClonerService.name);

  mapping = {
    lessons: {},
    assignments: {},
    knowledge_point_owners: {},
    document_links_class: {},
    document_links_class_topic: {},
    document_links_assignment: {},
    documents_class: {},
    documents_class_topic: {},
    documents_assignment: {},
  };

  constructor(
    @InjectRepository(Classes)
    private readonly classRepository: Repository<Classes>,
    private readonly eventEmitter: EventEmitter2,
    private readonly s3Service: AwsS3Service,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
    private readonly muxService: MuxService,
  ) {}

  @OnEvent('clone.class')
  async cloneDataToClass(payload: {
    fromId: number;
    toId: number;
  }): Promise<void> {
    this.logger.log('--- CLONE CLASS ---');
    this.logger.log(payload);
    this.logger.log('--------------------');

    const { fromId, toId } = payload;

    if (!fromId || !toId) {
      throw new InternalServerErrorException('fromId and toId are required');
    }

    await this.classRepository.manager.transaction(
      async (transactionalEntityManager) => {
        const fromClass = await this.classRepository.findOne({
          where: { id: fromId, isTemplate: true },
          relations: [
            'organization',
            'organization.documentBucket',
            'language',
            'classType',
            'rubricName',
          ],
        });

        const toClass = await this.classRepository.findOne({
          where: { id: toId },
          relations: [
            'organization',
            'organization.documentBucket',
            'language',
            'classType',
            'rubricName',
          ],
        });

        if (!fromClass) {
          throw new NotFoundException(`Class from ${fromId} not found`);
        }

        if (!toClass) {
          throw new NotFoundException(`Class to ${toId} not found`);
        }

        const documentClassLinks = await this.findDocumentLinks(
          fromClass.id,
          DOCUMENT_LINK_ID_TYPE.CLASS,
          transactionalEntityManager,
        );

        if (documentClassLinks.length > 0) {
          const documentClassIds = documentClassLinks.map(
            (documentLink) => documentLink.document.id,
          );

          const classDocuments = await this.findSpecificDocuments(
            fromClass.organization.id,
            documentClassIds,
            transactionalEntityManager,
          );

          for await (const classDocument of classDocuments) {
            const newClassDocument = await this.cloneDocument(
              {
                document: classDocument,
                organizationId: fromClass.organization.id,
                documentBucket: fromClass.organization.documentBucket,
              },
              {
                organizationId: toClass.organization.id,
                documentBucket: toClass.organization.documentBucket,
                documentPath: this.generateNewDocumentPath(
                  classDocument.documentPath,
                ),
              },
              transactionalEntityManager,
            );

            this.mapping.documents_class[classDocument.id] =
              newClassDocument.id;
          }

          for await (const documentClassLink of documentClassLinks) {
            const newDocumentClassLink = await this.cloneDocumentLink(
              {
                documentLink: documentClassLink,
                organizationId: fromClass.organization.id,
              },
              {
                organizationId: toClass.organization.id,
                documentId: this.getIdFromMapping(
                  'documents_class',
                  documentClassLink.document.id,
                ),
                ownerId: toClass.id,
              },
              transactionalEntityManager,
            );

            this.mapping.document_links_class[documentClassLink.id] =
              newDocumentClassLink.id;
          }
        }

        const classTopics = await this.findClassTopics(
          fromClass.organization.id,
          fromClass.id,
          transactionalEntityManager,
        );

        for await (const classTopic of classTopics) {
          const newClassTopic = await this.cloneClassTopic(
            {
              classTopic,
              organizationId: fromClass.organization.id,
            },
            {
              organizationId: toClass.organization.id,
              classId: toClass.id,
            },
            transactionalEntityManager,
          );

          this.mapping.lessons[classTopic.id] = newClassTopic.id;

          // Get document links
          const documentClassTopicLinks = await this.findDocumentLinks(
            classTopic.id,
            DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
            transactionalEntityManager,
          );

          if (documentClassTopicLinks.length > 0) {
            const documentClassTopicIds = documentClassTopicLinks.map(
              (documentLink) => documentLink.document.id,
            );

            const classTopicDocuments = await this.findSpecificDocuments(
              fromClass.organization.id,
              documentClassTopicIds,
              transactionalEntityManager,
            );

            for await (const classTopicDocument of classTopicDocuments) {
              const newClassTopicDocument = await this.cloneDocument(
                {
                  document: classTopicDocument,
                  organizationId: fromClass.organization.id,
                  documentBucket: fromClass.organization.documentBucket,
                },
                {
                  organizationId: toClass.organization.id,
                  documentBucket: toClass.organization.documentBucket,
                  documentPath: this.generateNewDocumentPath(
                    classTopicDocument.documentPath,
                  ),
                },
                transactionalEntityManager,
              );

              this.mapping.documents_class_topic[classTopicDocument.id] =
                newClassTopicDocument.id;
            }

            for await (const documentClassTopicLink of documentClassTopicLinks) {
              const newDocumentClassTopicLink = await this.cloneDocumentLink(
                {
                  documentLink: documentClassTopicLink,
                  organizationId: fromClass.organization.id,
                },
                {
                  organizationId: toClass.organization.id,
                  documentId: this.getIdFromMapping(
                    'documents_class_topic',
                    documentClassTopicLink.document.id,
                  ),
                  ownerId: newClassTopic.id,
                },
                transactionalEntityManager,
              );

              this.mapping.document_links_class_topic[
                documentClassTopicLink.id
              ] = newDocumentClassTopicLink.id;
            }
          }

          const assignments = await this.findAssignments(
            classTopic.id,
            transactionalEntityManager,
          );

          for await (const assignment of assignments) {
            const newAssignment = await this.cloneAssignment(
              {
                assignment,
                classTopicId: classTopic.id,
              },
              {
                classTopicId: newClassTopic.id,
              },
              transactionalEntityManager,
            );

            this.mapping.assignments[assignment.id] = newAssignment.id;

            const documentAssignmentLinks = await this.findDocumentLinks(
              assignment.id,
              DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
              transactionalEntityManager,
            );

            if (documentAssignmentLinks.length > 0) {
              const documentAssignmentIds = documentAssignmentLinks.map(
                (documentLink) => documentLink.document.id,
              );

              const assignmentDocuments = await this.findSpecificDocuments(
                fromClass.organization.id,
                documentAssignmentIds,
                transactionalEntityManager,
              );

              for await (const assignmentDocument of assignmentDocuments) {
                const newAssignmentDocument = await this.cloneDocument(
                  {
                    document: assignmentDocument,
                    organizationId: fromClass.organization.id,
                    documentBucket: fromClass.organization.documentBucket,
                  },
                  {
                    organizationId: toClass.organization.id,
                    documentBucket: toClass.organization.documentBucket,
                    documentPath: this.generateNewDocumentPath(
                      assignmentDocument.documentPath,
                    ),
                  },
                  transactionalEntityManager,
                );

                this.mapping.documents_assignment[assignmentDocument.id] =
                  newAssignmentDocument.id;
              }

              for await (const documentAssignmentLink of documentAssignmentLinks) {
                const newDocumentAssignmentLink = await this.cloneDocumentLink(
                  {
                    documentLink: documentAssignmentLink,
                    organizationId: fromClass.organization.id,
                  },
                  {
                    organizationId: toClass.organization.id,
                    documentId: this.getIdFromMapping(
                      'documents_assignment',
                      documentAssignmentLink.document.id,
                    ),
                    ownerId: newAssignment.id,
                  },
                  transactionalEntityManager,
                );

                this.mapping.document_links_assignment[
                  documentAssignmentLink.id
                ] = newDocumentAssignmentLink.id;
              }
            }
          }
        }

        const knowledgePointOwners = await this.findKnowledgePointOwners(
          transactionalEntityManager,
          Object.keys(this.mapping.assignments).map(Number),
          Object.keys(this.mapping.lessons).map(Number),
          fromClass.id,
        );

        for await (const knowledgePointOwner of knowledgePointOwners) {
          const newKnowledgePointOwner = await this.cloneKnowledgePointOwner(
            {
              knowledgePointOwner,
              organizationId: fromClass.organization.id,
            },
            {
              knowledgePointId: knowledgePointOwner.knowledgePoint.id,
              assignmentId: this.getIdFromMapping(
                'assignments',
                knowledgePointOwner.assignment?.id,
              ),
              classTopicId: this.getIdFromMapping(
                'lessons',
                knowledgePointOwner.classTopic?.id,
              ),
              classId: toClass.id,
            },
            transactionalEntityManager,
          );

          // Save knowledge point owner id to mapping
          this.mapping.knowledge_point_owners[knowledgePointOwner.id] =
            newKnowledgePointOwner.id;
        }

        this.logger.log('--- CLONE CLASS MATRIX ---');
        this.logger.log(this.mapping);
        this.logger.log('--------------------');
      },
    );
  }

  async findClassTopics(
    organizationId: number,
    classId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<ClassTopic[]> {
    return await transactionalEntityManager.find(ClassTopic, {
      where: { organization: { id: organizationId }, class: { id: classId } },
      relations: {
        topic: true,
        rubricName: true,
        class: true,
        image: true,
        language: true,
        publicationType: true,
        organization: {
          documentBucket: true,
        },
      },
      withDeleted: true,
    });
  }

  async cloneClassTopic(
    from: {
      classTopic: ClassTopic;
      organizationId: number;
    },
    to: {
      organizationId: number;
      classId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<ClassTopic> {
    const newClassTopic = transactionalEntityManager.create(ClassTopic, {
      ...from.classTopic,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      organization: { id: to.organizationId },
      class: { id: to.classId },
    });

    await transactionalEntityManager.save(newClassTopic);

    this.logger.log(
      `Copied class topic ${from.classTopic.id} to ${newClassTopic.id}`,
    );

    return newClassTopic;
  }

  async findAssignments(
    classTopicId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<Assignment[]> {
    return await transactionalEntityManager.find(Assignment, {
      where: { classTopic: { id: classTopicId }, deletedAt: null },
      relations: {
        rubricName: true,
        language: true,
        classTopic: true,
        picture: true,
        assignmentType: true,
        assignmentClassification: true,
        readingDifficultyLevel: true,
        assignmentEssayType: true,
        assignmentJournalType: true,
        assignmentWritingPromptType: true,
      },
      withDeleted: true,
    });
  }

  async cloneAssignment(
    from: {
      assignment: Assignment;
      classTopicId: number;
    },
    to: {
      classTopicId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<Assignment> {
    const newAssignment = transactionalEntityManager.create(Assignment, {
      ...from.assignment,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      classTopic: { id: to.classTopicId },
      createdYear: undefined,
      createdWeek: undefined,
      pictureId: undefined,
    });

    await transactionalEntityManager.save(newAssignment);

    // LA-920 - We need to create assignment status to avoid problems with assignment status
    const newAssignmentStatus = transactionalEntityManager.create(
      AssignmentStatus,
      {
        user: { id: 999999999 },
        assignment: { id: newAssignment.id },
        submissionStatusType: { id: SUBMISSION_STATUS_TYPE.NOT_STARTED },
        assignmentOverallStatusType: {
          id: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
        },
      },
    );

    await transactionalEntityManager.save(newAssignmentStatus);

    this.logger.log(
      `Copied assignment ${from.assignment.id} to ${newAssignment.id} [${from.assignment.assignmentName} with assignment status ${newAssignmentStatus.id}]`,
    );

    return newAssignment;
  }

  async findDocumentLinks(
    ownerId: number,
    documentLinkIdTypeId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<DocumentLink[]> {
    return await transactionalEntityManager.find(DocumentLink, {
      where: {
        ownerId: ownerId,
        documentLinkIdType: { id: documentLinkIdTypeId },
        deletedAt: null,
      },
      relations: { document: true, documentLinkIdType: true },
      withDeleted: true,
    });
  }

  async cloneDocumentLink(
    from: {
      documentLink: DocumentLink;
      organizationId: number;
    },
    to: {
      documentId: number;
      ownerId: number;
      organizationId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<DocumentLink> {
    const newDocumentLink = transactionalEntityManager.create(DocumentLink, {
      ...from.documentLink,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      document: { id: to.documentId },
      ownerId: to.ownerId,
    });

    await transactionalEntityManager.save(newDocumentLink);

    this.logger.log(
      `Copied document link ${from.documentLink.id} to ${newDocumentLink.id}`,
    );

    return newDocumentLink;
  }

  /** This function works in a bit different way - looking for a files with specific ID (based on document_link values) */
  async findSpecificDocuments(
    organizationId: number,
    documentIds: number[],
    transactionalEntityManager: EntityManager,
  ): Promise<Document[]> {
    return await transactionalEntityManager.find(Document, {
      where: {
        id: In(documentIds),
        organization: { id: organizationId },
        deletedAt: null,
      },
      relations: {
        documentBucket: true,
        documentType: true,
        readingDifficultyLevel: true,
        documentAccessPermission: true,
      },
      withDeleted: true,
    });
  }

  async cloneDocument(
    from: {
      document: Document;
      organizationId: number;
      documentBucket: DocumentBucket;
    },
    to: {
      organizationId: number;
      documentBucket: DocumentBucket;
      documentPath: string;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<Document> {
    const newDocument = transactionalEntityManager.create(Document, {
      ...from.document,
      id: undefined,
      publishedYear: undefined,
      publishedWeek: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      organization: { id: to.organizationId },
      documentBucket: to.documentBucket,
      documentPath: `${to.documentBucket.bucketName}/${to.documentPath}`,
    });

    await transactionalEntityManager.save(newDocument);

    this.eventEmitter.emit('clone.class.s3.document', {
      from: {
        id: from.document.id,
        path: this.getDocumentName(from.document.documentPath),
        bucket: from.documentBucket,
        isPublic:
          from.document?.documentType &&
          Number(from.document.documentType.id) === DOCUMENT_TYPE.MOVIE,
      },
      to: {
        id: newDocument.id,
        path: this.getDocumentName(newDocument.documentPath),
        bucket: to.documentBucket,
        isPublic:
          from.document?.documentType &&
          Number(from.document.documentType.id) === DOCUMENT_TYPE.MOVIE,
      },
    });

    if (
      from.document?.documentType &&
      Number(from.document.documentType.id) === DOCUMENT_TYPE.MOVIE
    ) {
      this.eventEmitter.emit('clone.class.s3.document.movie', {
        from: {
          id: from.document.id,
          organizationId: from.organizationId,
        },
        to: {
          id: newDocument.id,
          organizationId: to.organizationId,
        },
      });
    }

    this.logger.log(`Copied document ${from.document.id} to ${newDocument.id}`);

    return newDocument;
  }

  async findKnowledgePointOwners(
    transactionalEntityManager: EntityManager,
    assignmentIds?: number[],
    classTopicIds?: number[],
    classId?: number,
  ): Promise<KnowledgePointOwner[]> {
    return await transactionalEntityManager.find(KnowledgePointOwner, {
      where: [
        ...(assignmentIds ? [{ assignment: { id: In(assignmentIds) } }] : []),
        ...(classTopicIds ? [{ classTopic: { id: In(classTopicIds) } }] : []),
        ...(classId ? [{ class: { id: classId } }] : []),
      ],
      relations: {
        knowledgePoint: true,
        assignment: true,
        classTopic: true,
        class: true,
        organization: true,
      },
      withDeleted: true,
    });
  }

  async cloneKnowledgePointOwner(
    from: {
      knowledgePointOwner: KnowledgePointOwner;
      organizationId: number;
    },
    to: {
      knowledgePointId: number;
      assignmentId?: number;
      classTopicId?: number;
      classId?: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<KnowledgePointOwner> {
    const newKnowledgePointOwner = transactionalEntityManager.create(
      KnowledgePointOwner,
      {
        ...from.knowledgePointOwner,
        id: undefined,
        createdAt: undefined,
        updatedAt: undefined,
        knowledgePoint: { id: to.knowledgePointId },
        organization: from.knowledgePointOwner.organization
          ? { id: from.knowledgePointOwner.organization.id }
          : undefined,
        assignment: from.knowledgePointOwner.assignment
          ? { id: to.assignmentId }
          : undefined,
        classTopic: from.knowledgePointOwner.classTopic
          ? { id: to.classTopicId }
          : undefined,
        class: from.knowledgePointOwner.class ? { id: to.classId } : undefined,
      },
    );

    await transactionalEntityManager.save(newKnowledgePointOwner);

    this.logger.log(
      `Copied knowledge point owner ${from.knowledgePointOwner.id} to ${newKnowledgePointOwner.id} [${from.knowledgePointOwner.knowledgePoint.knowledgePointName}]`,
    );

    return newKnowledgePointOwner;
  }

  /**
   * Get the id from the mapping
   * @param mapping - The mapping to get the id from
   * @param id - The id to get from the mapping
   * @returns The id from the mapping or undefined if the id is not found
   */
  getIdFromMapping(mapping: keyof typeof this.mapping, id: number) {
    return this.mapping[mapping][id] || undefined;
  }

  /**
   * Generate a new document path
   * @param path - The path to generate the new document path from
   * @returns The new document path
   */
  generateNewDocumentPath(path: string): string {
    const filename = this.getDocumentName(path);
    const filenameParts = filename.split('-');

    filenameParts[0] = generateRandomString(3);
    const newFilename = filenameParts.join('-');

    return `${newFilename}`;
  }

  /**
   * Get the document name from the path
   * @param path - The path to get the document name from
   * @returns The document name
   */
  getDocumentName(path: string): string {
    const parts = path.split('/');
    return parts[parts.length - 1];
  }

  @OnEvent('clone.class.s3.document')
  async cloneS3Document(payload: {
    from: {
      id: number;
      path: string;
      bucket: DocumentBucket;
      isPublic: boolean;
    };
    to: { id: number; path: string; bucket: DocumentBucket; isPublic: boolean };
  }) {
    const { from, to } = payload;

    const copy = await this.s3Service.cloneFile(
      `${from.bucket.bucketName}/${from.path}`,
      `${to.bucket.bucketName}/${to.path}`,
      to.isPublic,
    );

    if (!copy) {
      this.eventEmitter.emit('clone.class.document.error', {
        documentId: from.id,
        from,
        to,
      });
    }
  }

  @OnEvent('clone.class.s3.document.movie')
  async cloneS3DocumentMovie(payload: {
    from: { id: number; organizationId: number };
    to: { id: number; organizationId: number };
  }) {
    // await 5s
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const { from, to } = payload;
    const documentRepository = await this.documentService.repository();

    const document = await documentRepository.findOne({
      where: { id: to.id, organization: { id: to.organizationId } },
      withDeleted: true,
    });

    if (!document) {
      this.logger.error(
        `Document not found for movie ${from.id} in organization ${from.organizationId}`,
      );
      return;
    }

    const movie = await this.muxService.uploadAssetFromUrl(
      await this.s3Service.getFileUrl(document.documentPath),
      `Document ${document.id} - ${document.title} | Loaded from AWS S3`,
      true,
    );

    await documentRepository.update(to.id, {
      videoId: movie.id,
      videoAssetId: movie.id,
    });

    this.logger.log(`Cloned movie ${from.id} to ${to.id}`);
  }

  @OnEvent('clone.class.document.error')
  async removeDocument(payload: {
    documentId: number;
    from: { id: number; path: string; bucket: DocumentBucket };
    to: { id: number; path: string; bucket: DocumentBucket };
  }) {
    const { documentId } = payload;

    this.logger.error(
      `Error cloning document: ${documentId}, from: ${JSON.stringify(
        payload.from.path,
      )}, to: ${JSON.stringify(payload.to.path)}`,
    );
  }
}
