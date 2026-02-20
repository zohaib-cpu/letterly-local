import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryRunner, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { DocumentLink } from '../../entities/document-link.entity';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../../user/dto/user.dto';
import { DocumentLinkDto } from '../../dto/document-link/document-link.dto';
import { DOCUMENT_LINK_ID_TYPE } from '../../constants/document-link-id-type.constant';
import { ClassTopicService } from '../../../classes/services/class-topic.service';
import { ClassService } from '../../../classes/services/classes.service';
import { CreateDocumentLinkDto } from '../../dto/document-link/create-document-link.dto';
import { AssignmentService } from '../../../assignments/services/assignment/assignment.service';
import { SubmissionService } from '../../../assignments/services/submission/submission.service';
import { DOCUMENT_ACCESS_PERMISSION } from '../../constants/document-access-permission.constant';
import { DocumentAccessPermission } from '../../entities/document-access-permission.entity';
import { USER_TYPE } from '../../../user/constants/user-type.constant';

@Injectable()
export class DocumentLinkService {
  constructor(
    @InjectRepository(DocumentLink)
    private readonly documentLinkRepository: Repository<DocumentLink>,
    private readonly classesService: ClassService,
    private readonly classTopicService: ClassTopicService,
    private readonly assignmentService: AssignmentService,
    private readonly submissionService: SubmissionService,
  ) {}

  async create(
    ownerId: number,
    queryRunner: QueryRunner,
    createDocumentLinkDto: CreateDocumentLinkDto,
  ): Promise<DocumentLink> {
    const documentLink = this.documentLinkRepository.create({
      ownerId,
      document: { id: createDocumentLinkDto.documentId },
      documentLinkIdType: {
        id:
          createDocumentLinkDto.documentLinkIdTypeId ||
          DOCUMENT_LINK_ID_TYPE.OWNER,
      },
      ...createDocumentLinkDto,
    });

    const savedDocument = await queryRunner.manager.save(
      DocumentLink,
      documentLink,
    );

    return savedDocument;
  }

  async findAllByOwner(
    search: {
      documentId?: number;
      documentLinkIdType?: number;
      ownerId?: number;
    },
    isDto: boolean = true,
  ): Promise<DocumentLinkDto[] | DocumentLink[]> {
    const documentLinks = await this.documentLinkRepository.find({
      where: {
        ...(search.documentId && { document: { id: search.documentId } }),
        ...(search.documentLinkIdType && {
          documentLinkIdType: { id: search.documentLinkIdType },
        }),
        ...(search.ownerId && { ownerId: search.ownerId }),
      },
      relations: ['document', 'documentLinkIdType'],
    });

    return isDto
      ? plainToInstance(DocumentLinkDto, documentLinks)
      : documentLinks;
  }

  async findOne(
    organization: OrganizationDto,
    user: UserDto,
    documentLinkId: number,
  ): Promise<DocumentLinkDto> {
    const documentLink = await this.documentLinkRepository.findOne({
      where: {
        id: documentLinkId,
      },
      relations: [
        'document',
        'documentLinkIdType',
        'document.organization',
        'document.documentType',
        'document.documentAccessPermission',
        'document.documentLinks',
      ],
    });

    if (!documentLink) {
      throw new NotFoundException('Document link not found');
    }

    await this.canUserAccessDocumentLink(
      organization,
      user,
      documentLink.document.documentAccessPermission,
      documentLink,
    );

    return plainToInstance(DocumentLinkDto, documentLink);
  }

  async findOneAndUpdate(
    organization: OrganizationDto,
    user: UserDto,
    documentLinkId: number,
  ): Promise<DocumentLinkDto> {
    const documentLink = await this.documentLinkRepository.findOne({
      where: {
        id: documentLinkId,
      },
      relations: ['document'],
    });

    if (!documentLink) {
      throw new NotFoundException('Document not found (#2)');
    }

    await this.documentLinkRepository.save(documentLink);

    return plainToInstance(DocumentLinkDto, documentLink);
  }

  async canUserAccessDocumentLink(
    organization: OrganizationDto,
    user: UserDto,
    documentAccessPermission: DocumentAccessPermission,
    documentLink: DocumentLink,
  ): Promise<boolean> {
    switch (Number(documentAccessPermission.id)) {
      case DOCUMENT_ACCESS_PERMISSION.PUBLIC:
        return true;
      case DOCUMENT_ACCESS_PERMISSION.PRIVATE:
        await this.canUserAccessDocumentLinkForPrivateDocument(
          organization,
          user,
          documentLink,
        );
        break;
      case DOCUMENT_ACCESS_PERMISSION.COACH:
        await this.canUserAccessDocumentLinkForCoachDocument(
          organization,
          user,
          documentLink,
        );
        break;
      case DOCUMENT_ACCESS_PERMISSION.STUDENT:
        await this.canUserAccessDocumentLinkForStudentDocument(
          organization,
          user,
          documentLink,
        );
        break;
    }

    return true;
  }

  async canUserAccessDocumentLinkForPrivateDocument(
    organization: OrganizationDto,
    user: UserDto,
    documentLink: DocumentLink,
  ): Promise<boolean> {
    switch (Number(documentLink.documentLinkIdType.id)) {
      case DOCUMENT_LINK_ID_TYPE.OWNER:
        if (Number(documentLink.ownerId) !== Number(user.id)) {
          throw new ForbiddenException(
            'User is not allowed to perform this action (#4)',
          );
        }
        break;
      case DOCUMENT_LINK_ID_TYPE.CLASS:
        await this.classesService.canUserAccessClass(
          organization,
          user.id,
          documentLink.ownerId,
        );
        break;
      case DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC:
        await this.classTopicService.canUserAccessClassTopic(
          organization,
          user.id,
          documentLink.ownerId,
        );
        break;
      case DOCUMENT_LINK_ID_TYPE.ASSIGNMENT:
        await this.assignmentService.canUserAccessAssignment(
          organization,
          user.id,
          documentLink.ownerId,
        );
        break;
      case DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT:
      case DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK:
        await this.submissionService.canUserAccessSubmission(
          organization,
          user.id,
          documentLink.ownerId,
        );
        break;
    }

    return true;
  }

  async canUserAccessDocumentLinkForCoachDocument(
    organization: OrganizationDto,
    user: UserDto,
    documentLink: DocumentLink,
  ): Promise<boolean> {
    // Access only for admin / coach
    if (
      [USER_TYPE.STUDENT, USER_TYPE.PARENT, USER_TYPE.GUARDIAN].includes(
        Number(user.userType),
      )
    ) {
      throw new ForbiddenException(
        'User is not allowed to perform this action (#6)',
      );
    }

    this.canUserAccessDocumentLinkForStudentDocument(
      organization,
      user,
      documentLink,
    );

    return true;
  }

  async canUserAccessDocumentLinkForStudentDocument(
    organization: OrganizationDto,
    user: UserDto,
    documentLink: DocumentLink,
  ): Promise<boolean> {
    // Admin
    if (
      USER_TYPE.ADMINISTRATOR === Number(user.userType) ||
      USER_TYPE.SUPER_ADMINISTRATOR === Number(user.userType) ||
      USER_TYPE.LETTERLY_ADMINISTRATOR === Number(user.userType)
    ) {
      return true;
    }

    // Coach is assigned to class
    if (documentLink.documentLinkIdType.id === DOCUMENT_LINK_ID_TYPE.CLASS) {
      await this.classesService.canUserAccessClass(
        organization,
        user.id,
        documentLink.ownerId,
      );
    }

    if (
      documentLink.documentLinkIdType.id === DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC
    ) {
      await this.classTopicService.canUserAccessClassTopic(
        organization,
        user.id,
        documentLink.ownerId,
      );
    }

    if (
      documentLink.documentLinkIdType.id === DOCUMENT_LINK_ID_TYPE.ASSIGNMENT
    ) {
      await this.assignmentService.canUserAccessAssignment(
        organization,
        user.id,
        documentLink.ownerId,
      );
    }

    if (
      documentLink.documentLinkIdType.id ===
        DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT ||
      documentLink.documentLinkIdType.id ===
        DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK
    ) {
      await this.submissionService.canUserAccessSubmission(
        organization,
        user.id,
        documentLink.ownerId,
      );
    }

    return true;
  }
}
