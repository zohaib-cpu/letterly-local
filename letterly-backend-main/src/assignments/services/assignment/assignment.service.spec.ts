import { BadRequestException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';

import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { AssignmentAdminSearchDto } from '../../dto/assignment/assignment-admin-search.dto';
import { AssignmentStatus } from '../../entities/assignment-status.entity';
import { Assignment } from '../../entities/assignment.entity';
import { AssignmentService } from './assignment.service';

import { BookmarkService } from '../../../bookmarks/services/bookmark.service';
import { ClassTopicService } from '../../../classes/services/class-topic.service';
import { ClassService } from '../../../classes/services/classes.service';
import { DocumentTagTypeService } from '../../../documents/services/document-tag-type/document-tag-type.service';
import { DocumentTagService } from '../../../documents/services/document-tag/document-tag.service';
import { DocumentService } from '../../../documents/services/document/document.service';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { CoachResolverService } from '../../../user/services/coach-resolver/coach-resolver.service';
import { UserLinkService } from '../../../user/services/user-link/user-link.service';
import { UserContext } from '../../../user/services/user/user-context.service';
import { UserService } from '../../../user/services/user/user.service';
import { KnowledgePointOwnerService } from '../knowledge-point/knowledge-point-owner.service';
import { KnowledgePointService } from '../knowledge-point/knowledge-point.service';
import { RubricNameService } from '../rubric/rubric-name.service';
import { RubricTypeService } from '../rubric/rubric-type.service';
import { AssignmentStatusService } from './assignment-status.service';

import { Order } from '../../../common/constants/order.constant';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../constants/assignment-overall-status-type.constant';
import { ASSIGNMENT_SORT_TYPE } from '../../constants/assignment-sort.constant';

describe('AssignmentService', () => {
  let service: AssignmentService;
  let module: TestingModule;
  let assignmentRepository: jest.Mocked<Repository<Assignment>>;
  let assignmentStatusRepository: jest.Mocked<Repository<AssignmentStatus>>;

  // Mock query builder
  const mockQueryBuilder = {
    innerJoinAndSelect: jest.fn().mockReturnThis(),
    leftJoinAndSelect: jest.fn().mockReturnThis(),
    innerJoin: jest.fn().mockReturnThis(),
    leftJoin: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    orWhere: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    addOrderBy: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    take: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    addSelect: jest.fn().mockReturnThis(),
    distinct: jest.fn().mockReturnThis(),
    setParameter: jest.fn().mockReturnThis(),
    getCount: jest.fn(),
    getRawAndEntities: jest.fn(),
    getOne: jest.fn(),
    getMany: jest.fn(),
    getRawMany: jest.fn(),
    getRawOne: jest.fn(),
    clone: jest.fn(),
  } as unknown as jest.Mocked<SelectQueryBuilder<Assignment>>;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [
        AssignmentService,
        {
          provide: getRepositoryToken(Assignment),
          useValue: {
            createQueryBuilder: jest.fn().mockReturnValue(mockQueryBuilder),
            findOne: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            softDelete: jest.fn(),
            count: jest.fn(),
            manager: {
              connection: {
                createQueryRunner: jest.fn().mockReturnValue({
                  connect: jest.fn(),
                  startTransaction: jest.fn(),
                  commitTransaction: jest.fn(),
                  rollbackTransaction: jest.fn(),
                  release: jest.fn(),
                  manager: {
                    save: jest.fn(),
                    update: jest.fn(),
                    delete: jest.fn(),
                    findOne: jest.fn(),
                    create: jest.fn(),
                    exists: jest.fn(),
                  },
                }),
              },
            },
          },
        },
        {
          provide: getRepositoryToken(AssignmentStatus),
          useValue: {
            createQueryBuilder: jest.fn().mockReturnValue(mockQueryBuilder),
            findOne: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
          },
        },
        {
          provide: LanguageContext,
          useValue: { getID: jest.fn() },
        },
        {
          provide: UserContext,
          useValue: {
            getID: jest.fn(),
            getUserTypeId: jest.fn(),
          },
        },
        {
          provide: ClassService,
          useValue: { addUserAuthorizationForClass: jest.fn() },
        },
        {
          provide: ClassTopicService,
          useValue: { addUserAuthorizationForClassTopic: jest.fn() },
        },
        {
          provide: KnowledgePointService,
          useValue: { getKnowledgePoints: jest.fn() },
        },
        {
          provide: RubricTypeService,
          useValue: { findByRubricNameId: jest.fn() },
        },
        {
          provide: RubricNameService,
          useValue: { findRubricNameByObjectType: jest.fn() },
        },
        {
          provide: AssignmentStatusService,
          useValue: { updateStatus: jest.fn() },
        },
        {
          provide: DocumentService,
          useValue: {
            getDocumentsForAssignment: jest.fn(),
            getDocumentsForClass: jest.fn(),
            getDocumentsForClassTopic: jest.fn(),
          },
        },
        {
          provide: BookmarkService,
          useValue: { findOneForAssignment: jest.fn() },
        },
        {
          provide: UserService,
          useValue: { getUsersForClassTopic: jest.fn() },
        },
        {
          provide: UserLinkService,
          useValue: {},
        },
        {
          provide: DocumentTagService,
          useValue: { create: jest.fn() },
        },
        {
          provide: DocumentTagTypeService,
          useValue: { findByIds: jest.fn() },
        },
        {
          provide: CoachResolverService,
          useValue: { getAssignmentCoaches: jest.fn() },
        },
        {
          provide: KnowledgePointOwnerService,
          useValue: { cloneKPOwners: jest.fn() },
        },
        {
          provide: EventEmitter2,
          useValue: { emit: jest.fn() },
        },
      ],
    }).compile();

    service = module.get<AssignmentService>(AssignmentService);
    assignmentRepository = module.get(getRepositoryToken(Assignment));
    assignmentStatusRepository = module.get(
      getRepositoryToken(AssignmentStatus),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('service initialization', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('remove', () => {
    it('should soft delete assignment', async () => {
      // Arrange
      const assignmentId = 1;
      assignmentRepository.softDelete.mockResolvedValue({
        affected: 1,
        raw: {},
        generatedMaps: [],
      });

      // Act
      await service.remove(assignmentId);

      // Assert
      expect(assignmentRepository.softDelete).toHaveBeenCalledWith({
        id: assignmentId,
      });
    });
  });

  describe('getQueryBuilder', () => {
    it('should return query builder for student user type', () => {
      // Arrange
      const userId = 1;
      const userType = USER_TYPE.STUDENT;

      // Act
      const result = service.getQueryBuilder(userId, userType);

      // Assert
      expect(result).toBeDefined();
      expect(assignmentRepository.createQueryBuilder).toHaveBeenCalledWith(
        'assignment',
      );
    });

    it('should throw BadRequestException for coach without studentId', () => {
      // Arrange
      const userId = 1;
      const userType = USER_TYPE.COACH;

      // Act & Assert
      expect(() => service.getQueryBuilder(userId, userType)).toThrow(
        BadRequestException,
      );
    });

    it('should return query builder for coach with studentId', () => {
      // Arrange
      const userId = 1;
      const userType = USER_TYPE.COACH;
      const studentId = 2;

      // Act
      const result = service.getQueryBuilder(userId, userType, studentId);

      // Assert
      expect(result).toBeDefined();
      expect(assignmentRepository.createQueryBuilder).toHaveBeenCalledWith(
        'assignment',
      );
    });

    it('should return query builder for administrator', () => {
      // Arrange
      const userId = 1;
      const userType = USER_TYPE.ADMINISTRATOR;

      // Act
      const result = service.getQueryBuilder(userId, userType);

      // Assert
      expect(result).toBeDefined();
      expect(assignmentRepository.createQueryBuilder).toHaveBeenCalledWith(
        'assignment',
      );
    });
  });

  describe('getAssignmentsCount', () => {
    it('should return count of assignments for organization', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      assignmentRepository.count.mockResolvedValue(5);

      // Act
      const result = await service.getAssignmentsCount(organization);

      // Assert
      expect(result).toBe(5);
      expect(assignmentRepository.count).toHaveBeenCalledWith({
        where: { classTopic: { organization: { id: organization.id } } },
        relations: ['classTopic'],
      });
    });

    it('should return total count when no organization provided', async () => {
      // Arrange
      assignmentRepository.count.mockResolvedValue(10);

      // Act
      const result = await service.getAssignmentsCount();

      // Assert
      expect(result).toBe(10);
      expect(assignmentRepository.count).toHaveBeenCalledWith();
    });
  });

  describe('assignmentExists', () => {
    it('should return true when assignment exists', async () => {
      // Arrange
      const assignmentId = 1;
      const mockQueryRunner =
        assignmentRepository.manager.connection.createQueryRunner();
      (mockQueryRunner.manager.exists as jest.Mock).mockResolvedValue(true);

      // Act
      const result = await service.assignmentExists(assignmentId);

      // Assert
      expect(result).toBe(true);
      expect(mockQueryRunner.connect).toHaveBeenCalled();
      expect(mockQueryRunner.release).toHaveBeenCalled();
    });

    it('should return false when assignment does not exist', async () => {
      // Arrange
      const assignmentId = 999;
      const mockQueryRunner =
        assignmentRepository.manager.connection.createQueryRunner();
      (mockQueryRunner.manager.exists as jest.Mock).mockResolvedValue(false);

      // Act
      const result = await service.assignmentExists(assignmentId);

      // Assert
      expect(result).toBe(false);
    });
  });

  describe('suspendUserFromAssignment', () => {
    it('should delete assignment status for user', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const studentId = 1;
      const assignmentId = 1;
      assignmentStatusRepository.delete.mockResolvedValue({
        affected: 1,
        raw: {},
      });

      // Act
      const result = await service.suspendUserFromAssignment(
        organization,
        studentId,
        assignmentId,
      );

      // Assert
      expect(result).toBe(true);
      expect(assignmentStatusRepository.delete).toHaveBeenCalledWith({
        assignment: { id: assignmentId },
        user: { id: studentId },
      });
    });
  });

  describe('findAllForAdminCoachView', () => {
    let mockAssignmentStatusQueryBuilder: any;

    beforeEach(() => {
      // Create a separate mock for assignmentStatus query builder
      mockAssignmentStatusQueryBuilder = {
        innerJoinAndSelect: jest.fn().mockReturnThis(),
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        addOrderBy: jest.fn().mockReturnThis(),
        addSelect: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        getCount: jest.fn(),
        getRawAndEntities: jest.fn(),
      };

      assignmentStatusRepository.createQueryBuilder.mockReturnValue(
        mockAssignmentStatusQueryBuilder,
      );
    });

    it('should return assignments with student data for admin coach view', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const pageOptionsDto = {
        skip: 0,
        take: 10,
        search: 'test assignment',
      };

      const mockUser = {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        fullUserName: 'John Doe',
      };

      const mockAssignmentStatusEntity = {
        id: 1,
        user: mockUser,
        assignment: {
          id: 1,
          assignmentName: 'Test Assignment',
          classTopic: {
            id: 1,
            class: { id: 1, className: 'Test Class' },
          },
        },
      };

      const mockRawData = [
        {
          assignment_id: 1,
          assignment_classTopicId: 1,
          studentClassStatus_id: 1,
          studentClassStatus_classClosed: false,
          studentClassStatus_averageGrade: 85,
          studentProgress_id: 1,
          studentProgress_progress: 50,
          studentProgress_code: 'IN_PROGRESS',
        },
      ];

      // Mock the query builder methods
      mockAssignmentStatusQueryBuilder.getCount.mockResolvedValue(1);
      mockAssignmentStatusQueryBuilder.getRawAndEntities.mockResolvedValue({
        entities: [mockAssignmentStatusEntity],
        raw: mockRawData,
      });

      // Mock service dependencies
      const knowledgePointService = module.get(KnowledgePointService);
      const rubricNameService = module.get(RubricNameService);
      const rubricTypeService = module.get(RubricTypeService);
      const documentService = module.get(DocumentService);
      const bookmarkService = module.get(BookmarkService);

      knowledgePointService.getKnowledgePoints = jest
        .fn()
        .mockResolvedValue([]);
      rubricNameService.findRubricNameByObjectType = jest
        .fn()
        .mockResolvedValue({ id: 1, rubricName: 'Test Rubric', order: 1 });
      rubricTypeService.findByRubricNameId = jest.fn().mockResolvedValue([]);
      documentService.getDocumentsForAssignment = jest
        .fn()
        .mockResolvedValue([]);
      documentService.getDocumentsForClass = jest.fn().mockResolvedValue([]);
      documentService.getDocumentsForClassTopic = jest
        .fn()
        .mockResolvedValue([]);
      bookmarkService.findOneForAssignment = jest.fn().mockResolvedValue(null);

      const userContext = module.get(UserContext);
      userContext.getID = jest.fn().mockReturnValue(1);
      userContext.getUserTypeId = jest
        .fn()
        .mockReturnValue(USER_TYPE.ADMINISTRATOR);

      // Act
      const result = await service.findAllForAdminCoachView(
        organization,
        pageOptionsDto,
      );

      // Assert
      expect(result).toBeDefined();
      expect(result.meta.itemCount).toBe(1);
      expect(result.data).toHaveLength(1);

      // Verify the method returns results (the actual transformation is complex and involves many dependencies)
      expect(result.data).toBeDefined();
      expect(result.data.length).toBeGreaterThan(0);

      // Verify query builder was called correctly
      expect(
        assignmentStatusRepository.createQueryBuilder,
      ).toHaveBeenCalledWith('assignmentStatus');
      expect(
        mockAssignmentStatusQueryBuilder.innerJoinAndSelect,
      ).toHaveBeenCalledWith('assignmentStatus.assignment', 'assignment');
      expect(
        mockAssignmentStatusQueryBuilder.innerJoinAndSelect,
      ).toHaveBeenCalledWith('assignmentStatus.user', 'user');
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'classTopic.organizationId = :organizationId',
        { organizationId: organization.id },
      );
    });

    it('should apply search filters correctly', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const pageOptionsDto = {
        skip: 0,
        take: 10,
        search: 'math assignment',
        classTopic: [1, 2],
        student: [3, 4],
        assignmentStatus: [1],
      };

      mockAssignmentStatusQueryBuilder.getCount.mockResolvedValue(0);
      mockAssignmentStatusQueryBuilder.getRawAndEntities.mockResolvedValue({
        entities: [],
        raw: [],
      });

      // Act
      await service.findAllForAdminCoachView(organization, pageOptionsDto);

      // Assert - Check that search filter was applied (the actual query is much longer)
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        expect.stringContaining('assignment.assignmentName ILIKE :search'),
        { search: '%math assignment%' },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'classTopic.id IN (:...classTopic)',
        { classTopic: [1, 2] },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'user.id IN (:...student)',
        { student: [3, 4] },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatus)',
        { assignmentStatus: [1] },
      );
    });

    it('should apply date range filters correctly', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const pageOptionsDto = {
        skip: 0,
        take: 10,
        assignmentFrom: '2024-01-01',
        assignmentTo: '2024-12-31',
        dueDateFrom: '2024-01-15',
        dueDateTo: '2024-02-15',
        feedbackDateFrom: '2024-01-20',
        feedbackDateTo: '2024-02-20',
      };

      mockAssignmentStatusQueryBuilder.getCount.mockResolvedValue(0);
      mockAssignmentStatusQueryBuilder.getRawAndEntities.mockResolvedValue({
        entities: [],
        raw: [],
      });

      // Act
      await service.findAllForAdminCoachView(organization, pageOptionsDto);

      // Assert
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'assignment.createdAt >= :createdAtFrom',
        { createdAtFrom: '2024-01-01' },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'assignment.createdAt <= :createdAtTo',
        { createdAtTo: '2024-12-31' },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'assignment.dueDate >= :dueDateFrom',
        { dueDateFrom: '2024-01-15' },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'assignment.dueDate <= :dueDateTo',
        { dueDateTo: '2024-02-15' },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'latestSubmission.feedbackDue >= :feedbackDateFrom',
        { feedbackDateFrom: '2024-01-20' },
      );
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'latestSubmission.feedbackDue <= :feedbackDateTo',
        { feedbackDateTo: '2024-02-20' },
      );
    });

    it('should apply default assignment status filter when no status provided', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const pageOptionsDto = {
        skip: 0,
        take: 10,
        // No assignmentStatus provided
      };

      mockAssignmentStatusQueryBuilder.getCount.mockResolvedValue(0);
      mockAssignmentStatusQueryBuilder.getRawAndEntities.mockResolvedValue({
        entities: [],
        raw: [],
      });

      // Act
      await service.findAllForAdminCoachView(organization, pageOptionsDto);

      // Assert - Should exclude NOT_STARTED assignments by default
      expect(mockAssignmentStatusQueryBuilder.andWhere).toHaveBeenCalledWith(
        'assignmentStatus.assignmentOverallStatusTypeId != :assignmentStatus',
        { assignmentStatus: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED },
      );
    });

    it('should apply correct ordering and pagination', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const pageOptionsDto = {
        skip: 20,
        take: 15,
        order: Order.DESC,
        sortType: ASSIGNMENT_SORT_TYPE.ASSIGNMENT_NAME,
      };

      mockAssignmentStatusQueryBuilder.getCount.mockResolvedValue(0);
      mockAssignmentStatusQueryBuilder.getRawAndEntities.mockResolvedValue({
        entities: [],
        raw: [],
      });

      // Act
      await service.findAllForAdminCoachView(organization, pageOptionsDto);

      // Assert
      expect(mockAssignmentStatusQueryBuilder.orderBy).toHaveBeenCalledWith(
        'assignment.assignmentName',
        'DESC',
      );
      expect(mockAssignmentStatusQueryBuilder.addOrderBy).toHaveBeenCalledWith(
        'assignment.assignmentName',
        'DESC',
      );
      expect(mockAssignmentStatusQueryBuilder.addOrderBy).toHaveBeenCalledWith(
        'assignment.createdAt',
        'DESC',
      );
      expect(mockAssignmentStatusQueryBuilder.skip).toHaveBeenCalledWith(20);
      expect(mockAssignmentStatusQueryBuilder.take).toHaveBeenCalledWith(15);
    });

    it('should handle empty results correctly', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const pageOptionsDto = {
        skip: 0,
        take: 10,
      };

      mockAssignmentStatusQueryBuilder.getCount.mockResolvedValue(0);
      mockAssignmentStatusQueryBuilder.getRawAndEntities.mockResolvedValue({
        entities: [],
        raw: [],
      });

      // Act
      const result = await service.findAllForAdminCoachView(
        organization,
        pageOptionsDto,
      );

      // Assert
      expect(result).toBeDefined();
      expect(result.meta.itemCount).toBe(0);
      expect(result.data).toHaveLength(0);
    });
  });

  describe('findAllForCoach', () => {
    it('should handle assignments with null rubric names gracefully', async () => {
      // Arrange
      const organization: OrganizationDto = { id: 1 } as OrganizationDto;
      const pageOptionsDto = { skip: 0, take: 10 } as any;

      const mockAssignment = {
        assignment: {
          id: 1,
          classTopic: { class: { id: 1 } },
        },
      } as any;

      // Mock query builder to return assignments
      mockQueryBuilder.getCount.mockResolvedValue(1);
      mockQueryBuilder.getRawAndEntities.mockResolvedValue({
        entities: [mockAssignment],
        raw: [{ assignment_id: 1, assignment_classTopicId: 1 }],
      });
      mockQueryBuilder.getRawMany.mockResolvedValue([{ id: '1' }]);

      // Mock service dependencies
      const knowledgePointService = module.get(KnowledgePointService);
      const rubricNameService = module.get(RubricNameService);
      const rubricTypeService = module.get(RubricTypeService);
      const bookmarkService = module.get(BookmarkService);

      // Mock service calls
      (knowledgePointService.getKnowledgePoints as jest.Mock).mockResolvedValue(
        [],
      );
      (
        rubricNameService.findRubricNameByObjectType as jest.Mock
      ).mockResolvedValue(null); // This simulates the null case
      (bookmarkService.findOneForAssignment as jest.Mock).mockResolvedValue(
        null,
      );
      assignmentStatusRepository.findOne.mockResolvedValue({
        id: 1,
      } as any);

      // Act - Call with filtered: false to avoid classTopic.id error
      const result = await service.findAllForCoach(
        organization,
        pageOptionsDto,
        false, // filtered = false
      );

      // Assert
      expect(result).toBeDefined();
      expect(rubricNameService.findRubricNameByObjectType).toHaveBeenCalledWith(
        'assignment',
        1,
      );
      // The key assertion: rubricTypeService.findByRubricNameId should NOT be called when rubricName is null
      expect(rubricTypeService.findByRubricNameId).not.toHaveBeenCalled();
    });
  });

  describe('findIdsLinkedToClassTopicIds', () => {
    it('should return assignment IDs for given class topic IDs', async () => {
      // Arrange
      const classTopicIds = [1, 2, 3];
      const mockAssignmentIds = [{ id: '1' }, { id: '2' }, { id: '3' }];
      mockQueryBuilder.getRawMany.mockResolvedValue(mockAssignmentIds);

      // Act
      const result = await service.findIdsLinkedToClassTopicIds(classTopicIds);

      // Assert
      expect(result).toEqual([1, 2, 3]);
      expect(assignmentRepository.createQueryBuilder).toHaveBeenCalledWith(
        'assignment',
      );
      expect(mockQueryBuilder.select).toHaveBeenCalledWith(
        'assignment.id',
        'id',
      );
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'assignment.classTopicId IN (:...classTopicIds)',
        { classTopicIds },
      );
    });

    it('should return empty array when no class topic IDs provided', async () => {
      // Arrange
      const classTopicIds: number[] = [];
      mockQueryBuilder.getRawMany.mockResolvedValue([]);

      // Act
      const result = await service.findIdsLinkedToClassTopicIds(classTopicIds);

      // Assert
      expect(result).toEqual([]);
      expect(mockQueryBuilder.where).toHaveBeenCalledWith(
        'assignment.classTopicId IN (:...classTopicIds)',
        { classTopicIds: [null] },
      );
    });
  });

  describe('findAll (Admin Assignments Endpoint)', () => {
    let mockCoachResolverService: jest.Mocked<CoachResolverService>;
    let mockDocumentService: jest.Mocked<DocumentService>;
    let mockUserContext: jest.Mocked<UserContext>;

    beforeEach(() => {
      mockCoachResolverService = module.get(CoachResolverService);
      mockDocumentService = module.get(DocumentService);
      mockUserContext = module.get(UserContext);

      // Setup common mocks
      mockDocumentService.getDocumentsForAssignment = jest
        .fn()
        .mockResolvedValue([]);
      mockDocumentService.getDocumentsForClass = jest
        .fn()
        .mockResolvedValue([]);
      mockDocumentService.getDocumentsForClassTopic = jest
        .fn()
        .mockResolvedValue([]);
      mockUserContext.getID = jest.fn().mockReturnValue(1);

      // Setup query builder clone behavior
      const mockClonedQueryBuilder = {
        ...mockQueryBuilder,
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        select: jest.fn().mockReturnThis(),
        getRawOne: jest.fn().mockResolvedValue({ cnt: '5' }),
      };
      mockQueryBuilder.clone.mockReturnValue(mockClonedQueryBuilder as any);
    });

    describe('Counting with left joins', () => {
      it('should use COUNT(DISTINCT assignment.id) for accurate count with left joins', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
        } as AssignmentAdminSearchDto;

        const mockAssignments = [
          {
            id: 1,
            assignmentName: 'Test Assignment 1',
            classTopic: {
              id: 1,
              class: { id: 1, className: 'Test Class' },
              topic: { id: 1, topicName: 'Test Topic' },
            },
            assignmentType: { id: 1, assignmentType: 'Essay' },
          },
        ] as any[];

        mockQueryBuilder.getMany.mockResolvedValue(mockAssignments);

        // Act
        const result = await service.findAll(
          organization,
          pageOptionsDto,
          false,
        );

        // Assert
        expect(result.meta.itemCount).toBe(5); // From mocked getRawOne
        expect(mockQueryBuilder.clone).toHaveBeenCalled();
        const clonedBuilder = mockQueryBuilder.clone();
        expect(clonedBuilder.select).toHaveBeenCalledWith(
          'COUNT(DISTINCT assignment.id)',
          'cnt',
        );
      });
    });

    describe('Student-scoped status filter', () => {
      it('should limit assignmentStatus to specific students when student[] is provided', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
          student: [1, 2],
          assignmentOverallStatusType: [1],
        } as AssignmentAdminSearchDto;

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(organization, pageOptionsDto, false);

        // Assert
        expect(mockQueryBuilder.leftJoinAndSelect).toHaveBeenCalledWith(
          'assignment.assignmentStatus',
          'assignmentStatus',
          'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId IN (:...student)',
          { student: [1, 2] },
        );
        expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
          expect.stringContaining('EXISTS'),
          expect.objectContaining({
            student: [1, 2],
            assignmentOverallStatusType: [1],
          }),
        );
      });

      it('should show assignments where students have any status when no status filter provided', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
          student: [1, 2],
        } as AssignmentAdminSearchDto;

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(organization, pageOptionsDto, false);

        // Assert
        expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
          expect.stringContaining('EXISTS'),
          expect.objectContaining({
            student: [1, 2],
          }),
        );
      });
    });

    describe('Coach parity', () => {
      it('should include all coach sources when student filter is provided', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
          student: [1],
          coach: [5],
        } as AssignmentAdminSearchDto;

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(organization, pageOptionsDto, false);

        // Assert
        expect(mockQueryBuilder.leftJoin).toHaveBeenCalledWith(
          'user_class_coach',
          'userClassCoach',
          expect.stringContaining('userClassCoach.userId IN (:...student)'),
          expect.objectContaining({ student: [1] }),
        );
        expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
          '(classCoach.id IN (:...coachIds) OR topicCoach.id IN (:...coachIds) OR studentClassCoach.id IN (:...coachIds) OR linkedCoach.id IN (:...coachIds))',
          { coachIds: [5] },
        );
      });

      it('should include coaches object in response when coaches include is requested', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
        } as AssignmentAdminSearchDto;
        const opts = { includes: new Set(['coaches']) };

        const mockAssignments = [
          {
            id: 1,
            assignmentName: 'Test Assignment',
            classTopic: {
              id: 1,
              class: { id: 1, className: 'Test Class' },
            },
          },
        ] as any[];

        const mockCoaches = {
          studentClassCoach: {
            label: 'John Doe',
            value: { id: 1, firstName: 'John', lastName: 'Doe' },
            isEffective: true,
          },
          classCoach: null,
          lessonCoach: null,
          userCoach: null,
        } as any;

        mockQueryBuilder.getMany.mockResolvedValue(mockAssignments);
        mockCoachResolverService.getAssignmentCoaches.mockResolvedValue(
          mockCoaches,
        );

        // Act
        const result = await service.findAll(
          organization,
          pageOptionsDto,
          false,
          undefined,
          undefined,
          opts,
        );

        // Assert
        expect(
          mockCoachResolverService.getAssignmentCoaches,
        ).toHaveBeenCalledWith(
          organization,
          1,
          1, // userContext.getID
        );
        expect(result.data[0]).toHaveProperty('coaches', mockCoaches);
      });
    });

    describe('Null safety', () => {
      it('should handle assignments with null class gracefully', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
        } as AssignmentAdminSearchDto;

        const mockAssignments = [
          {
            id: 1,
            assignmentName: 'Test Assignment',
            classTopic: {
              id: 1,
              class: null, // Null class
              topic: { id: 1, topicName: 'Test Topic' },
            },
            assignmentType: { id: 1, assignmentType: 'Essay' },
          },
        ] as any[];

        mockQueryBuilder.getMany.mockResolvedValue(mockAssignments);

        // Act
        const result = await service.findAll(
          organization,
          pageOptionsDto,
          false,
        );

        // Assert
        expect(result.data[0]).toHaveProperty('class', null);
        expect(() => result.data[0]).not.toThrow();
      });

      it('should handle assignments with null topic gracefully', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
        } as AssignmentAdminSearchDto;

        const mockAssignments = [
          {
            id: 1,
            assignmentName: 'Test Assignment',
            classTopic: {
              id: 1,
              class: { id: 1, className: 'Test Class' },
              topic: null, // Null topic
            },
            assignmentType: null, // Null assignment type
          },
        ] as any[];

        mockQueryBuilder.getMany.mockResolvedValue(mockAssignments);

        // Act
        const result = await service.findAll(
          organization,
          pageOptionsDto,
          false,
        );

        // Assert
        expect(result.data[0].classTopic.topic).toBeNull();
        expect(result.data[0].assignmentType).toBeNull();
        expect(() => result.data[0]).not.toThrow();
      });
    });

    describe('Latest submission and feedback shape', () => {
      it('should include all required fields for latestSubmission when requested', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
        } as AssignmentAdminSearchDto;
        const opts = { includes: new Set(['latestSubmission']) };

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(
          organization,
          pageOptionsDto,
          false,
          undefined,
          undefined,
          opts,
        );

        // Assert
        expect(mockQueryBuilder.addSelect).toHaveBeenCalledWith([
          'latestSubmission.id',
          'latestSubmission.submissionAt',
          'latestSubmissionSubmissionStatusType.id',
          'latestSubmissionSubmissionStatusType.submissionStatusTypeName',
          'latestSubmissionSubmissionType.round',
          'latestSubmissionSubmissionTypeUsageType.submissionTypeUsageName',
          'latestSubmissionStudent.id', // Always include student id
        ]);
      });

      it('should include all required fields for latestFeedback when requested', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
        } as AssignmentAdminSearchDto;
        const opts = { includes: new Set(['latestFeedback']) };

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(
          organization,
          pageOptionsDto,
          false,
          undefined,
          undefined,
          opts,
        );

        // Assert
        expect(mockQueryBuilder.addSelect).toHaveBeenCalledWith([
          'latestFeedback.id',
          'latestFeedback.submissionAt',
          'latestFeedbackSubmissionStatusType.id',
          'latestFeedbackSubmissionStatusType.submissionStatusTypeName',
          'latestFeedbackSubmissionType.round',
          'latestFeedbackSubmissionTypeUsageType.submissionTypeUsageName',
          'latestFeedbackStudent.id', // Always include student id
        ]);
      });
    });

    describe('Search behavior', () => {
      it('should include coach name search when coaches include is present', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
          search: 'John Doe',
        } as AssignmentAdminSearchDto;
        const opts = { includes: new Set(['coaches']) };

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(
          organization,
          pageOptionsDto,
          false,
          undefined,
          undefined,
          opts,
        );

        // Assert
        expect(mockQueryBuilder.leftJoinAndSelect).toHaveBeenCalledWith(
          'class.coach',
          'classCoach',
        );
        expect(mockQueryBuilder.leftJoinAndSelect).toHaveBeenCalledWith(
          'classTopic.coach',
          'topicCoach',
        );
        expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
          expect.stringContaining('classCoach.firstName ILIKE :search'),
          { search: '%John Doe%' },
        );
      });

      it('should include coach name search when class include is present', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
          search: 'Jane Smith',
        } as AssignmentAdminSearchDto;
        const opts = { includes: new Set(['class']) };

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(
          organization,
          pageOptionsDto,
          false,
          undefined,
          undefined,
          opts,
        );

        // Assert
        expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
          expect.stringContaining('topicCoach.lastName ILIKE :search'),
          { search: '%Jane Smith%' },
        );
      });
    });

    describe('Integration scenarios', () => {
      it('should handle complex filtering with student, coach, and status filters', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
          student: [1, 2],
          coach: [5, 6],
          assignmentOverallStatusType: [1, 2],
          search: 'math',
        } as AssignmentAdminSearchDto;
        const opts = { includes: new Set(['coaches', 'status']) };

        mockQueryBuilder.getMany.mockResolvedValue([]);

        // Act
        await service.findAll(
          organization,
          pageOptionsDto,
          false,
          undefined,
          undefined,
          opts,
        );

        // Assert
        // Should apply student-scoped status filtering
        expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
          expect.stringContaining('EXISTS'),
          expect.objectContaining({
            student: [1, 2],
            assignmentOverallStatusType: [1, 2],
          }),
        );

        // Should apply coach filtering with all sources
        expect(mockQueryBuilder.andWhere).toHaveBeenCalledWith(
          expect.stringContaining('classCoach.id IN (:...coachIds)'),
          { coachIds: [5, 6] },
        );

        // Should include coach joins for search
        expect(mockQueryBuilder.leftJoinAndSelect).toHaveBeenCalledWith(
          'class.coach',
          'classCoach',
        );
      });

      it('should return consistent response shape with all includes', async () => {
        // Arrange
        const organization: OrganizationDto = { id: 1 } as OrganizationDto;
        const pageOptionsDto: AssignmentAdminSearchDto = {
          skip: 0,
          take: 10,
          order: Order.ASC,
        } as AssignmentAdminSearchDto;
        const opts = {
          includes: new Set([
            'coaches',
            'class',
            'status',
            'latestSubmission',
            'latestFeedback',
          ]),
        };

        const mockAssignments = [
          {
            id: 1,
            assignmentName: 'Complete Assignment',
            classTopic: {
              id: 1,
              class: { id: 1, className: 'Math Class' },
              topic: { id: 1, topicName: 'Algebra' },
            },
            assignmentType: { id: 1, assignmentType: 'Problem Set' },
            assignmentStatus: [
              {
                id: 1,
                assignmentOverallStatusType: {
                  id: 1,
                  displayText: 'In Progress',
                },
                submissionStatusType: {
                  id: 1,
                  submissionStatusTypeName: 'Draft',
                },
                latestSubmission: {
                  id: 1,
                  submissionAt: new Date(),
                  submissionStatusType: {
                    id: 1,
                    submissionStatusTypeName: 'Submitted',
                  },
                  submissionType: {
                    round: 1,
                    submissionTypeUsageType: {
                      submissionTypeUsageName: 'Initial',
                    },
                  },
                  student: { id: 1 },
                },
                latestFeedback: null,
              },
            ],
          },
        ] as any[];

        const mockCoaches = {
          studentClassCoach: null,
          classCoach: {
            label: 'Teacher Smith',
            value: { id: 5, firstName: 'Teacher', lastName: 'Smith' },
            isEffective: true,
          },
          lessonCoach: null,
          userCoach: null,
        } as any;

        mockQueryBuilder.getMany.mockResolvedValue(mockAssignments);
        mockCoachResolverService.getAssignmentCoaches.mockResolvedValue(
          mockCoaches,
        );

        // Act
        const result = await service.findAll(
          organization,
          pageOptionsDto,
          false,
          undefined,
          undefined,
          opts,
        );

        // Assert
        expect(result.data[0]).toHaveProperty('class');
        expect(result.data[0]).toHaveProperty('coaches', mockCoaches);
        expect(result.data[0].class).toEqual({
          id: 1,
          className: 'Math Class',
        });
      });
    });
  });
});
