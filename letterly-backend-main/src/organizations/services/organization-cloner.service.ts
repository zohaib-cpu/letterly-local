import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, In, Repository } from 'typeorm';
import { Organization } from '../entities/organization.entity';
import { OnEvent } from '@nestjs/event-emitter';
import { Program } from '../../programs/entities/program.entity';
import { Logger } from '@nestjs/common';
import { Course } from '../../programs/entities/course.entity';
import { Classes } from '../../classes/entities/classes.entity';
import { KnowledgePoint } from '../../assignments/entities/knowledge-point.entity';
import { RubricName } from '../../assignments/entities/rubric-name.entity';
import { RubricType } from '../../assignments/entities/rubric-type.entity';
import { ClassCourse } from '../../programs/entities/class-course.entity';
import { ClassTopic } from '../../classes/entities/class-topic.entity';
import { Topic } from '../../classes/entities/topic.entity';
import { Assignment } from '../../assignments/entities/assignment.entity';
import { DocumentLink } from '../../documents/entities/document-link.entity';
import { Document } from '../../documents/entities/document.entity';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { AwsS3Service } from '../../aws/services/s3.service';
import { DOCUMENT_LINK_ID_TYPE } from '../../documents/constants/document-link-id-type.constant';
import { generateRandomString } from '../../helpers/string';
import { DocumentBucket } from '../../documents/entities/document-bucket.entity';
import { DOCUMENT_TYPE } from '../../documents/constants/document-type.constant';
import { MuxService } from '../../mux/mux.service';
import { DocumentService } from '../../documents/services/document/document.service';
import { KnowledgePointOwner } from '../../assignments/entities/knowledge-point-owner.entity';
import { ClassType } from '../../classes/entities/class-type.entity';
import { AssignmentStatus } from '../../assignments/entities/assignment-status.entity';
import { SUBMISSION_STATUS_TYPE } from '../../assignments/constants/submission-status-type.constant';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../assignments/constants/assignment-overall-status-type.constant';

@Injectable()
export class OrganizationClonerService {
  private readonly logger = new Logger(OrganizationClonerService.name);

  mapping = {
    programs: {},
    courses: {},
    classes: {},
    class_courses: {},
    class_types: {},
    topics: {},
    lessons: {},
    assignments: {},
    knowledge_points: {},
    knowledge_point_owners: {},
    rubric_names: {},
    rubric_types: {},
    document_links_class: {},
    document_links_class_topic: {},
    document_links_assignment: {},
    documents_class: {},
    documents_class_topic: {},
    documents_assignment: {},
  };

  constructor(
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
    private readonly eventEmitter: EventEmitter2,
    private readonly s3Service: AwsS3Service,
    private readonly muxService: MuxService,
    private readonly documentService: DocumentService,
  ) {}

  @OnEvent('clone.org-rubric-name')
  async partialCloneRubricName(payload: {
    organizationId: number;
    rubricNameId: number;
  }): Promise<void> {
    const { organizationId, rubricNameId } = payload;

    if (!organizationId || !rubricNameId) {
      throw new InternalServerErrorException(
        'organizationId and rubricNameId are required',
      );
    }

    await this.organizationRepository.manager.transaction(
      async (transactionalEntityManager) => {
        try {
          const organization = await transactionalEntityManager.findOne(
            Organization,
            {
              where: { id: organizationId },
            },
          );

          const rubricName = await transactionalEntityManager.findOne(
            RubricName,
            {
              where: { id: rubricNameId },
              relations: { language: true },
            },
          );

          const newRubricName = await this.cloneRubricName(
            {
              rubricName,
              organizationId,
            },
            {
              organizationId,
            },
            transactionalEntityManager,
          );

          await transactionalEntityManager.save(newRubricName);

          const rubricTypes = await transactionalEntityManager.find(
            RubricType,
            {
              where: [
                {
                  organization: { id: organizationId },
                  rubricName: { id: rubricName.id },
                },
                {
                  organization: null,
                  rubricName: { id: rubricName.id },
                },
              ],
              relations: { rubricName: true, language: true },
            },
          );

          for await (const rubricType of rubricTypes) {
            await this.cloneRubricType(
              {
                rubricType,
                organizationId: organizationId,
              },
              {
                organizationId: organizationId,
                rubricNameId: newRubricName.id,
              },
              transactionalEntityManager,
            );
          }

          organization.rubricName = newRubricName;

          await transactionalEntityManager.save(organization);
        } catch (err) {
          this.logger.error(err);
          throw err;
        }
      },
    );
  }

  @OnEvent('clone.organization')
  async cloneDataToOrganization(payload: {
    fromId: number;
    toId: number;
  }): Promise<void> {
    const { fromId, toId } = payload;

    if (!fromId || !toId) {
      throw new InternalServerErrorException('fromId and toId are required');
    }

    await this.organizationRepository.manager.transaction(
      async (transactionalEntityManager) => {
        try {
          const fromOrganization = await this.organizationRepository.findOne({
            where: { id: fromId, isTemplate: true },
            relations: ['documentBucket'],
          });

          const toOrganization = await this.organizationRepository.findOne({
            where: { id: toId },
            relations: ['documentBucket'],
          });

          if (!fromOrganization) {
            throw new NotFoundException(
              `Organization from ${fromId} not found`,
            );
          }

          if (!toOrganization) {
            throw new NotFoundException(`Organization to ${toId} not found`);
          }

          const knowledgePoints = await this.findKnowledgePoints(
            fromId,
            transactionalEntityManager,
          );

          for await (const knowledgePoint of knowledgePoints) {
            const newKnowledgePoint = await this.cloneKnowledgePoint(
              {
                knowledgePoint,
                organizationId: toOrganization.id,
              },
              {
                organizationId: toOrganization.id,
              },
              transactionalEntityManager,
            );

            // Save knowledge point id to mapping
            this.mapping.knowledge_points[knowledgePoint.id] =
              newKnowledgePoint.id;
          }

          const rubricNames = await this.findRubricNames(
            fromId,
            transactionalEntityManager,
          );

          for await (const rubricName of rubricNames) {
            const newRubricName = await this.cloneRubricName(
              {
                rubricName,
                organizationId: fromOrganization.id,
              },
              {
                organizationId: toOrganization.id,
              },
              transactionalEntityManager,
            );

            // Save rubric name id to mapping
            this.mapping.rubric_names[rubricName.id] = newRubricName.id;
          }

          const rubricTypes = await this.findRubricTypes(
            fromId,
            transactionalEntityManager,
          );

          for await (const rubricType of rubricTypes) {
            const newRubricType = await this.cloneRubricType(
              {
                rubricType,
                organizationId: fromOrganization.id,
              },
              {
                organizationId: toOrganization.id,
                rubricNameId: this.getIdFromMapping(
                  'rubric_names',
                  rubricType?.rubricName?.id,
                ),
              },
              transactionalEntityManager,
            );

            // Save rubric type id to mapping
            this.mapping.rubric_types[rubricType.id] = newRubricType.id;
          }

          const classTypes = await this.findClassTypes(
            fromId,
            transactionalEntityManager,
          );

          for await (const classType of classTypes) {
            const newClassType = await this.cloneClassType(
              { classType, organizationId: fromOrganization.id },
              { organizationId: toOrganization.id },
              transactionalEntityManager,
            );

            // Save class type id to mapping
            this.mapping.class_types[classType.id] = newClassType.id;
          }

          const programs = await this.findPrograms(
            fromId,
            transactionalEntityManager,
          );

          for await (const program of programs) {
            const newProgram = await this.cloneProgram(
              {
                program,
                organization: fromOrganization,
              },
              {
                organization: toOrganization,
              },
              transactionalEntityManager,
            );

            // Save program id to mapping
            this.mapping.programs[program.id] = newProgram.id;
          }

          const courses = await this.findCourses(
            fromId,
            transactionalEntityManager,
          );

          for await (const course of courses) {
            const newCourse = await this.cloneCourse(
              {
                course,
                organizationId: fromOrganization.id,
              },
              {
                organizationId: toOrganization.id,
                programId: this.getIdFromMapping('programs', course.program.id),
                owningCourseId: this.getIdFromMapping(
                  'courses',
                  course.owningCourse?.id,
                ),
              },
              transactionalEntityManager,
            );

            // Save course id to mapping
            this.mapping.courses[course.id] = newCourse.id;
          }

          const topics = await this.findTopics(
            fromId,
            transactionalEntityManager,
          );

          for await (const topic of topics) {
            const newTopic = await this.cloneTopic(
              {
                topic,
                organizationId: toOrganization.id,
              },
              {
                organizationId: toOrganization.id,
              },
              transactionalEntityManager,
            );

            // Save topic id to mapping
            this.mapping.topics[topic.id] = newTopic.id;
          }

          const classes = await this.findClasses(
            fromId,
            transactionalEntityManager,
          );

          for await (const classItem of classes) {
            const newClass = await this.cloneClass(
              {
                class: classItem,
                organizationId: fromOrganization.id,
                documentBucket: fromOrganization.documentBucket,
              },
              {
                organizationId: toOrganization.id,
                rubricNameId: this.getIdFromMapping(
                  'rubric_names',
                  classItem?.rubricName?.id,
                ),
                documentBucket: toOrganization.documentBucket,
                classTypeId: this.getIdFromMapping(
                  'class_types',
                  classItem?.classType?.id,
                ),
              },
              transactionalEntityManager,
            );

            this.mapping.classes[classItem.id] = newClass.id;

            const documentClassLinks = await this.findDocumentLinks(
              classItem.id,
              DOCUMENT_LINK_ID_TYPE.CLASS,
              transactionalEntityManager,
            );

            if (documentClassLinks.length > 0) {
              const documentClassIds = documentClassLinks.map(
                (documentLink) => documentLink.document.id,
              );

              const classDocuments = await this.findSpecificDocuments(
                fromOrganization.id,
                documentClassIds,
                transactionalEntityManager,
              );

              for await (const classDocument of classDocuments) {
                const newClassDocument = await this.cloneDocument(
                  {
                    document: classDocument,
                    organizationId: toOrganization.id,
                    documentBucket: fromOrganization.documentBucket,
                  },
                  {
                    organizationId: toOrganization.id,
                    documentBucket: toOrganization.documentBucket,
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
                    organizationId: fromOrganization.id,
                  },
                  {
                    organizationId: toOrganization.id,
                    documentId: this.getIdFromMapping(
                      'documents_class',
                      documentClassLink.document.id,
                    ),
                    ownerId: newClass.id,
                  },
                  transactionalEntityManager,
                );

                this.mapping.document_links_class[documentClassLink.id] =
                  newDocumentClassLink.id;
              }
            }
          }

          const classCourses = await this.findClassCourses(
            fromId,
            transactionalEntityManager,
          );

          for await (const classCourse of classCourses) {
            const newClassCourse = await this.cloneClassCourse(
              {
                classCourse,
                organizationId: toOrganization.id,
              },
              {
                organizationId: toOrganization.id,
                courseId: this.getIdFromMapping(
                  'courses',
                  classCourse.course.id,
                ),
                classId: this.getIdFromMapping('classes', classCourse.class.id),
              },
              transactionalEntityManager,
            );

            this.mapping.class_courses[classCourse.id] = newClassCourse.id;
          }

          const classTopics = await this.findClassTopics(
            fromId,
            transactionalEntityManager,
          );

          for await (const classTopic of classTopics) {
            const newClassTopic = await this.cloneClassTopic(
              {
                classTopic,
                organizationId: fromOrganization.id,
                documentBucket: fromOrganization.documentBucket,
              },
              {
                organizationId: toOrganization.id,
                topicId: this.getIdFromMapping('topics', classTopic.topic.id),
                classId: this.getIdFromMapping('classes', classTopic.class.id),
                rubricNameId: this.getIdFromMapping(
                  'rubric_names',
                  classTopic?.rubricName?.id,
                ),
                documentBucket: toOrganization.documentBucket,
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
                fromOrganization.id,
                documentClassTopicIds,
                transactionalEntityManager,
              );

              for await (const classTopicDocument of classTopicDocuments) {
                const newClassTopicDocument = await this.cloneDocument(
                  {
                    document: classTopicDocument,
                    organizationId: toOrganization.id,
                    documentBucket: fromOrganization.documentBucket,
                  },
                  {
                    organizationId: toOrganization.id,
                    documentBucket: toOrganization.documentBucket,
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
                    organizationId: fromOrganization.id,
                  },
                  {
                    organizationId: toOrganization.id,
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
                  organizationId: fromOrganization.id,
                  documentBucket: fromOrganization.documentBucket,
                },
                {
                  classTopicId: newClassTopic.id,
                  rubricNameId: this.getIdFromMapping(
                    'rubric_names',
                    assignment?.rubricName?.id,
                  ),
                  organizationId: toOrganization.id,
                  documentBucket: toOrganization.documentBucket,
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
                  fromOrganization.id,
                  documentAssignmentIds,
                  transactionalEntityManager,
                );

                for await (const assignmentDocument of assignmentDocuments) {
                  const newAssignmentDocument = await this.cloneDocument(
                    {
                      document: assignmentDocument,
                      organizationId: toOrganization.id,
                      documentBucket: fromOrganization.documentBucket,
                    },
                    {
                      organizationId: toOrganization.id,
                      documentBucket: toOrganization.documentBucket,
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
                  const newDocumentAssignmentLink =
                    await this.cloneDocumentLink(
                      {
                        documentLink: documentAssignmentLink,
                        organizationId: fromOrganization.id,
                      },
                      {
                        organizationId: toOrganization.id,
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
            knowledgePoints.map((knowledgePoint) => knowledgePoint.id),
            transactionalEntityManager,
          );

          for await (const knowledgePointOwner of knowledgePointOwners) {
            const newKnowledgePointOwner = await this.cloneKnowledgePointOwner(
              {
                knowledgePointOwner,
                organizationId: toOrganization.id,
              },
              {
                knowledgePointId: this.getIdFromMapping(
                  'knowledge_points',
                  knowledgePointOwner.knowledgePoint.id,
                ),
                assignmentId: this.getIdFromMapping(
                  'assignments',
                  knowledgePointOwner.assignment?.id,
                ),
                classTopicId: this.getIdFromMapping(
                  'lessons',
                  knowledgePointOwner.classTopic?.id,
                ),
                classId: this.getIdFromMapping(
                  'classes',
                  knowledgePointOwner.class?.id,
                ),
                organizationId: toOrganization.id,
              },
              transactionalEntityManager,
            );

            // Save knowledge point owner id to mapping
            this.mapping.knowledge_point_owners[knowledgePointOwner.id] =
              newKnowledgePointOwner.id;
          }

          this.logger.log('--- CLONE MATRIX ---');
          this.logger.log(this.mapping);
          this.logger.log('--------------------');
        } catch (error) {
          this.logger.error(error);
          throw error;
        } finally {
          this.logger.log('--- CLONE MATRIX END ---');
        }
      },
    );
  }

  async findPrograms(
    fromId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<Program[]> {
    return await transactionalEntityManager.find(Program, {
      where: { organization: { id: fromId }, deletedAt: null },
      relations: { language: true },
      withDeleted: true,
    });
  }

  async cloneProgram(
    from: {
      program: Program;
      organization: Organization;
    },
    to: {
      organization: Organization;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<Program> {
    const newProgram = transactionalEntityManager.create(Program, {
      ...from.program,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      organization: to.organization,
    });

    await transactionalEntityManager.save(newProgram);

    this.logger.log(
      `Copied program ${from.program.id} to ${newProgram.id} [${from.program.programName}]`,
    );

    return newProgram;
  }

  async findCourses(
    fromId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<Course[]> {
    return await transactionalEntityManager.find(Course, {
      where: {
        organization: { id: fromId },
        deletedAt: null,
      },
      relations: { language: true, program: true, owningCourse: true },
    });
  }

  async cloneCourse(
    from: {
      course: Course;
      organizationId: number;
    },
    to: {
      organizationId: number;
      programId: number;
      owningCourseId?: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<Course> {
    const newCourse = transactionalEntityManager.create(Course, {
      ...from.course,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      program: { id: to.programId },
      organization: { id: to.organizationId },
      owningCourse: to.owningCourseId ? { id: to.owningCourseId } : undefined,
    });

    await transactionalEntityManager.save(newCourse);

    this.logger.log(
      `Copied course ${from.course.id} to ${newCourse.id} [${from.course.courseName} / ${to.programId}]`,
    );

    return newCourse;
  }

  async findClasses(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<Classes[]> {
    return await transactionalEntityManager.find(Classes, {
      where: {
        organization: { id: organizationId },
        deletedAt: null,
      },
      relations: {
        language: true,
        classType: true,
        organization: true,
        rubricName: true,
        smallPicture: {
          documentType: true,
          documentAccessPermission: true,
          readingDifficultyLevel: true,
        },
        largePicture: {
          documentType: true,
          documentAccessPermission: true,
          readingDifficultyLevel: true,
        },
        iconPicture: {
          documentType: true,
          documentAccessPermission: true,
          readingDifficultyLevel: true,
        },
      },
      withDeleted: true,
    });
  }

  async cloneClass(
    from: {
      class: Classes;
      organizationId: number;
      documentBucket?: DocumentBucket;
    },
    to: {
      organizationId: number;
      rubricNameId: number;
      classTypeId: number;
      documentBucket?: DocumentBucket;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<Classes> {
    const newClass = transactionalEntityManager.create(Classes, {
      ...from.class,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      smallPicture: null,
      largePicture: null,
      iconPicture: null,
      duration: null,
      coach: null,
      rubricName: {
        id: to.rubricNameId,
      },
      classType: { id: to.classTypeId },
      organization: { id: to.organizationId },
    });

    await transactionalEntityManager.save(newClass);

    if (from.class.smallPicture) {
      const newSmallPicture = await this.cloneDocument(
        {
          document: from.class.smallPicture,
          organizationId: to.organizationId,
          documentBucket: from.documentBucket,
        },
        {
          organizationId: to.organizationId,
          documentBucket: to.documentBucket,
          documentPath: this.generateNewDocumentPath(
            from.class.smallPicture.documentPath,
          ),
        },
        transactionalEntityManager,
      );

      newClass.smallPicture = { id: newSmallPicture.id } as Document;
    }

    if (from.class.largePicture) {
      const newLargePicture = await this.cloneDocument(
        {
          document: from.class.largePicture,
          organizationId: to.organizationId,
          documentBucket: from.documentBucket,
        },
        {
          organizationId: to.organizationId,
          documentBucket: to.documentBucket,
          documentPath: this.generateNewDocumentPath(
            from.class.largePicture.documentPath,
          ),
        },
        transactionalEntityManager,
      );

      newClass.largePicture = { id: newLargePicture.id } as Document;
    }

    if (from.class.iconPicture) {
      const newIconPicture = await this.cloneDocument(
        {
          document: from.class.iconPicture,
          organizationId: to.organizationId,
          documentBucket: from.documentBucket,
        },
        {
          organizationId: to.organizationId,
          documentBucket: to.documentBucket,
          documentPath: this.generateNewDocumentPath(
            from.class.iconPicture.documentPath,
          ),
        },
        transactionalEntityManager,
      );

      newClass.iconPicture = { id: newIconPicture.id } as Document;
    }

    await transactionalEntityManager.save(newClass);

    this.logger.log(
      `Copied class ${from.class.id} to ${newClass.id} [${from.class.className}]`,
    );

    return newClass;
  }

  async findKnowledgePoints(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<KnowledgePoint[]> {
    return await transactionalEntityManager.find(KnowledgePoint, {
      where: { organization: { id: organizationId }, deletedAt: null },
      relations: {
        language: true,
        knowledgePointClassification: true,
      },
      withDeleted: true,
    });
  }

  async cloneKnowledgePoint(
    from: {
      knowledgePoint: KnowledgePoint;
      organizationId: number;
    },
    to: {
      organizationId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<KnowledgePoint> {
    const newKnowledgePoint = transactionalEntityManager.create(
      KnowledgePoint,
      {
        ...from.knowledgePoint,
        id: undefined,
        createdAt: undefined,
        updatedAt: undefined,
        organization: { id: to.organizationId },
      },
    );

    await transactionalEntityManager.save(newKnowledgePoint);

    this.logger.log(
      `Copied knowledge point ${from.knowledgePoint.id} to ${newKnowledgePoint.id} [${from.knowledgePoint.knowledgePointName}]`,
    );

    return newKnowledgePoint;
  }

  async findKnowledgePointOwners(
    knowledgePointIds: number[],
    transactionalEntityManager: EntityManager,
  ): Promise<KnowledgePointOwner[]> {
    return await transactionalEntityManager.find(KnowledgePointOwner, {
      where: { knowledgePoint: { id: In(knowledgePointIds) }, deletedAt: null },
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
      organizationId?: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<KnowledgePointOwner> {
    const newKnowledgePointOwner = transactionalEntityManager.create(
      KnowledgePointOwner,
      {
        ...from.knowledgePointOwner,
        createdAt: undefined,
        updatedAt: undefined,
        id: undefined,
        knowledgePoint: { id: to.knowledgePointId },
        organization: from.knowledgePointOwner.organization
          ? { id: to.organizationId }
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

  async findRubricNames(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<RubricName[]> {
    return await transactionalEntityManager.find(RubricName, {
      where: { organization: { id: organizationId } },
      relations: { language: true },
      withDeleted: true,
    });
  }

  async cloneRubricName(
    from: {
      rubricName: RubricName;
      organizationId: number;
    },
    to: {
      organizationId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<RubricName> {
    const newRubricName = transactionalEntityManager.create(RubricName, {
      ...from.rubricName,
      id: undefined,
      organization: { id: to.organizationId },
    });

    await transactionalEntityManager.save(newRubricName);

    this.logger.log(
      `Copied rubric name ${from.rubricName.id} to ${newRubricName.id} [${from.rubricName.rubricName}]`,
    );

    return newRubricName;
  }

  async findRubricTypes(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<RubricType[]> {
    return await transactionalEntityManager.find(RubricType, {
      where: {
        organization: { id: organizationId },
      },
      relations: { rubricName: true, language: true },
      withDeleted: true,
    });
  }

  async cloneRubricType(
    from: {
      rubricType: RubricType;
      organizationId: number;
    },
    to: {
      organizationId: number;
      rubricNameId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<RubricType> {
    const newRubricType = transactionalEntityManager.create(RubricType, {
      ...from.rubricType,
      id: undefined,
      organization: { id: to.organizationId },
      rubricName: { id: to.rubricNameId },
    });

    await transactionalEntityManager.save(newRubricType);

    this.logger.log(
      `Copied rubric type ${from.rubricType.id} to ${newRubricType.id} [${newRubricType.rubricType}]`,
    );

    return newRubricType;
  }

  async findClassTypes(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<ClassType[]> {
    return await transactionalEntityManager.find(ClassType, {
      where: {
        organization: { id: organizationId },
      },
      relations: { language: true },
      withDeleted: true,
    });
  }

  async cloneClassType(
    from: {
      classType: ClassType;
      organizationId: number;
    },
    to: {
      organizationId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<ClassType> {
    const newClassType = transactionalEntityManager.create(ClassType, {
      ...from.classType,
      id: undefined,
      organization: { id: to.organizationId },
    });

    await transactionalEntityManager.save(newClassType);

    this.logger.log(
      `Copied class type ${from.classType.id} to ${newClassType.id} [${newClassType.classType}]`,
    );

    return newClassType;
  }

  async findClassCourses(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<ClassCourse[]> {
    return await transactionalEntityManager.find(ClassCourse, {
      where: { organization: { id: organizationId } },
      relations: { course: true, class: true },
      withDeleted: true,
    });
  }

  async cloneClassCourse(
    from: {
      classCourse: ClassCourse;
      organizationId: number;
    },
    to: {
      organizationId: number;
      courseId: number;
      classId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<ClassCourse> {
    const newClassCourse = transactionalEntityManager.create(ClassCourse, {
      ...from.classCourse,
      id: undefined,
      organization: { id: to.organizationId },
      course: { id: to.courseId },
      class: { id: to.classId },
    });

    await transactionalEntityManager.save(newClassCourse);

    this.logger.log(
      `Copied class course ${from.classCourse.id} to ${newClassCourse.id}`,
    );

    return newClassCourse;
  }

  async findTopics(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<Topic[]> {
    return await transactionalEntityManager.find(Topic, {
      where: { organization: { id: organizationId } },
      withDeleted: true,
    });
  }

  async cloneTopic(
    from: {
      topic: Topic;
      organizationId: number;
    },
    to: {
      organizationId: number;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<Topic> {
    const newTopic = transactionalEntityManager.create(Topic, {
      ...from.topic,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      organization: { id: to.organizationId },
    });

    await transactionalEntityManager.save(newTopic);

    this.logger.log(
      `Copied topic ${from.topic.id} to ${newTopic.id} [${from.topic.topicName}]`,
    );

    return newTopic;
  }

  async findClassTopics(
    organizationId: number,
    transactionalEntityManager: EntityManager,
  ): Promise<ClassTopic[]> {
    return await transactionalEntityManager.find(ClassTopic, {
      where: { organization: { id: organizationId } },
      relations: {
        topic: true,
        rubricName: true,
        class: true,
        language: true,
        publicationType: true,
        image: {
          documentType: true,
          documentAccessPermission: true,
          readingDifficultyLevel: true,
        },
      },
      withDeleted: true,
    });
  }

  async cloneClassTopic(
    from: {
      classTopic: ClassTopic;
      organizationId: number;
      documentBucket?: DocumentBucket;
    },
    to: {
      organizationId: number;
      topicId: number;
      classId: number;
      rubricNameId: number;
      documentBucket?: DocumentBucket;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<ClassTopic> {
    const newClassTopic = transactionalEntityManager.create(ClassTopic, {
      ...from.classTopic,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      organization: { id: to.organizationId },
      topic: { id: to.topicId },
      class: { id: to.classId },
      rubricName: { id: to.rubricNameId },
    });

    await transactionalEntityManager.save(newClassTopic);

    if (from.classTopic.image) {
      const newImage = await this.cloneDocument(
        {
          document: from.classTopic.image,
          organizationId: to.organizationId,
          documentBucket: from.documentBucket,
        },
        {
          organizationId: to.organizationId,
          documentBucket: to.documentBucket,
          documentPath: this.generateNewDocumentPath(
            from.classTopic.image.documentPath,
          ),
        },
        transactionalEntityManager,
      );

      newClassTopic.image = { id: newImage.id } as Document;
    }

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
        assignmentType: true,
        assignmentClassification: true,
        readingDifficultyLevel: true,
        assignmentEssayType: true,
        assignmentJournalType: true,
        assignmentWritingPromptType: true,
        picture: {
          documentType: true,
          documentAccessPermission: true,
          readingDifficultyLevel: true,
        },
      },
      withDeleted: true,
    });
  }

  async cloneAssignment(
    from: {
      assignment: Assignment;
      classTopicId: number;
      organizationId?: number;
      documentBucket?: DocumentBucket;
    },
    to: {
      classTopicId: number;
      rubricNameId: number;
      organizationId?: number;
      documentBucket?: DocumentBucket;
    },
    transactionalEntityManager: EntityManager,
  ): Promise<Assignment> {
    const newAssignment = transactionalEntityManager.create(Assignment, {
      ...from.assignment,
      id: undefined,
      createdAt: undefined,
      updatedAt: undefined,
      classTopic: { id: to.classTopicId },
      rubricName: { id: to.rubricNameId },
      createdYear: undefined,
      createdWeek: undefined,
      pictureId: undefined,
    });

    await transactionalEntityManager.save(newAssignment);

    if (from.assignment.picture) {
      const newImage = await this.cloneDocument(
        {
          document: from.assignment.picture,
          organizationId: to.organizationId,
          documentBucket: from.documentBucket,
        },
        {
          organizationId: to.organizationId,
          documentBucket: to.documentBucket,
          documentPath: this.generateNewDocumentPath(
            from.assignment.picture.documentPath,
          ),
        },
        transactionalEntityManager,
      );

      newAssignment.picture = { id: newImage.id } as Document;
    }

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
      createdAt: undefined,
      updatedAt: undefined,
      publishedYear: undefined,
      publishedWeek: undefined,
      organization: { id: to.organizationId },
      documentBucket: to.documentBucket,
      documentPath: to.documentBucket.bucketName + '/' + to.documentPath,
    });

    await transactionalEntityManager.save(newDocument);

    this.eventEmitter.emit('clone.s3.document', {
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
      this.eventEmitter.emit('clone.s3.document.movie', {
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

  /**
   * Static methods
   */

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

  /**
   * Events
   */

  @OnEvent('clone.s3.document')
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
      this.eventEmitter.emit('clone.document.error', {
        documentId: from.id,
        from,
        to,
      });
    }
  }

  @OnEvent('clone.s3.document.movie')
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
        `Document not found for movie ${to.id} in organization ${to.organizationId}`,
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

  @OnEvent('clone.document.error')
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
