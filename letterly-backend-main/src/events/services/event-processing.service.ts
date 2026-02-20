import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SUBMISSION_STATUS_TYPE } from '../../assignments/constants/submission-status-type.constant';
import { SUBMISSION_TYPE_USAGE_TYPE } from '../../assignments/constants/submission-type-usage-type.constant';
import { AssignmentStatus } from '../../assignments/entities/assignment-status.entity';
import { SubmissionService } from '../../assignments/services/submission/submission.service';
import { DefaultsService } from '../../defaults/defaults.service';
import { EMAIL_STATUS } from '../../emails/constants/email-status.constant';
import { EMAIL_TEMPLATES } from '../../emails/constants/email-templates.constant';
import { CreateEmailDto } from '../../emails/dto/create-email.dto';
import { EmailGenerationService } from '../../emails/services/email-generation.service';
import { EmailService } from '../../emails/services/email.service';
import { UserLinkService } from '../../user/services/user-link/user-link.service';
import { EVENT_RECORD_TYPE } from '../constants/event-record-type-ids.constant';
import { EventDto } from '../dto/event.dto';
import { EventsService } from './events.service';
@Injectable()
export class EventProcessingService {
  private readonly logger = new Logger(EventProcessingService.name);

  constructor(
    private readonly eventsService: EventsService,
    private readonly emailService: EmailService,
    private readonly emailGenerationService: EmailGenerationService,
    private readonly submissionService: SubmissionService,
    private readonly userLinkService: UserLinkService,
    private readonly configService: ConfigService,
    @InjectRepository(AssignmentStatus)
    private assignmentStatusRepository: Repository<AssignmentStatus>,
    private readonly defaultsService: DefaultsService,
  ) {}

  @OnEvent('emails.cron')
  async processUnprocessedEvents(): Promise<void> {
    this.logger.log('Processing unprocessed events');

    const unprocessedEvents = await this.eventsService.findUnprocessed();

    for await (const event of unprocessedEvents) {
      try {
        await this.processEvent(event);
      } catch (error) {
        this.logger.error(
          `Error processing event ${event.id}: ${error.message}`,
        );

        await this.eventsService.markAsProcessingFailed(event);
      }
    }

    this.logger.log(`Processed ${unprocessedEvents.length} events`);
  }

  private async processEvent(event: EventDto): Promise<boolean> {
    switch (event.eventRecordType.tableType) {
      case 'submission':
        await this.processSubmissionEvent(event);
        break;
      case 'assignment':
        await this.processAssignmentEvent(event);
        break;
      case 'user':
        await this.processUserEvent(event);
        break;
      // Add more cases for other event types
    }

    return await this.eventsService.markAsProcessed(event.id);
  }

  private async processSubmissionEvent(event: EventDto): Promise<void> {
    const submission = await this.submissionService.findOne(
      event.organization,
      event.relatedRecordId,
    );

    if (!submission) {
      throw new Error(`Submission not found for event ${event.id}`);
    }

    const frontendUrl = await this.defaultsService.getFrontendUrl(
      event.organization.organizationShortName,
    );

    const isDraft =
      Number(submission.submissionType.submissionTypeUsageType.id) ===
      SUBMISSION_TYPE_USAGE_TYPE.DRAFT;
    const isRecommendedForPublication = submission.readyToBePublished;
    let userIdsToSendEmail = [];
    let createEmailDto: CreateEmailDto;
    let coachIds = [];

    if (submission.assignment.id) {
      const effectiveCoachId = await this.userLinkService.getEffectiveCoachId(
        submission.student.id,
        submission.assignment.id,
      );

      coachIds = [effectiveCoachId];
    }

    if (isDraft) {
      userIdsToSendEmail = coachIds;
      // TODO: How to get master coach? Who will that be?

      for (const userId of userIdsToSendEmail) {
        const distributionString =
          await this.emailGenerationService.generateDistributionString({
            emailTemplateId: EMAIL_TEMPLATES.PENDING_REVIEW,
            data: {
              studentName: submission.student.id,
              assignmentName: submission.assignment.assignmentName,
              submissionUrl: `${frontendUrl}${event.organization.organizationShortName}/coach?assignmentStatus=%5B%221%22%2C%223%22%2C%225%22%2C%227%22%2C%229%22%2C%2211%22%2C%2213%22%2C%2221%22%2C%2223%22%2C%2225%22%2C%2220%22%5D&student=%5B%22${submission.student.id}%22%5D&page=1`,
            },
          });

        createEmailDto = {
          userId: userId,
          createdByUserId: submission.student.id,
          emailTemplateId: EMAIL_TEMPLATES.PENDING_REVIEW,
          processed: false,
          processingDateTime: new Date(),
          eventId: event.id,
          distributionString: distributionString,
          notificationString: `New submission for assignment: ${submission.assignment.assignmentName}`,
          acknowledged: false,
          emailStatusId: EMAIL_STATUS.PENDING_REVIEW,
        };

        // Create the email record
        await this.emailService.create(event.organization, createEmailDto);
      }
    } else {
      userIdsToSendEmail = [submission.student.id];
      // TODO: How to get parent ID?

      for (const userId of userIdsToSendEmail) {
        const distributionString =
          await this.emailGenerationService.generateDistributionString({
            emailTemplateId: isRecommendedForPublication
              ? EMAIL_TEMPLATES.APPROVED_FOR_PUBLICATION
              : EMAIL_TEMPLATES.FEEDBACK_AVAILABLE,
            data: {
              studentName: submission.student.id,
              assignmentName: submission.assignment.assignmentName,
              submissionUrl: `${frontendUrl}${event.organization.organizationShortName}/coach?assignmentStatus=%5B%221%22%2C%223%22%2C%225%22%2C%227%22%2C%229%22%2C%2211%22%2C%2213%22%2C%2221%22%2C%2223%22%2C%2225%22%2C%2220%22%5D&student=%5B%22${submission.student.id}%22%5D&page=1`,
            },
          });

        createEmailDto = {
          userId: userId,
          createdByUserId: coachIds[0],
          emailTemplateId: isRecommendedForPublication
            ? EMAIL_TEMPLATES.APPROVED_FOR_PUBLICATION
            : EMAIL_TEMPLATES.FEEDBACK_AVAILABLE,
          processed: false,
          processingDateTime: new Date(),
          eventId: event.id,
          distributionString: distributionString,
          notificationString: isRecommendedForPublication
            ? `Your article ${submission.assignment.assignmentName} is heading to publication!`
            : `You have feedback on: ${submission.assignment.assignmentName}`,
          acknowledged: false,
          emailStatusId: isRecommendedForPublication
            ? EMAIL_STATUS.APPROVED_FOR_PUBLICATION
            : EMAIL_STATUS.FEEDBACK_AVAILABLE,
        };

        // Create the email record
        await this.emailService.create(event.organization, createEmailDto);
      }
    }
  }

  private async processInviteEvent(event: EventDto): Promise<void> {
    // Logic for processing invite events
  }

  private async processAssignmentEvent(event: EventDto): Promise<void> {
    // Logic for processing assignment events
  }

  private async processUserEvent(event: EventDto): Promise<void> {
    const userId = event.relatedRecordId;
    const userAssignments = await this.getUserAssignmentsData(userId);
    let createEmailDto: CreateEmailDto;
    let distributionString: string;
    const frontendUrl = await this.defaultsService.getFrontendUrl(
      event.organization.organizationShortName,
    );

    switch (Number(event.eventRecordType.id)) {
      case EVENT_RECORD_TYPE.USER.SUNDAY_CHECK_IN:
        distributionString =
          await this.emailGenerationService.generateDistributionString({
            emailTemplateId: EMAIL_TEMPLATES.SUNDAY_CHECK_IN,
            data: {
              portalUrl: frontendUrl,
            },
          });

        createEmailDto = {
          userId: userId,
          createdByUserId: null,
          emailTemplateId: EMAIL_TEMPLATES.SUNDAY_CHECK_IN,
          processed: false,
          processingDateTime: new Date(),
          eventId: event.id,
          distributionString: distributionString,
          notificationString: '',
          acknowledged: true,
          emailStatusId: EMAIL_STATUS.SUNDAY_CHECK_IN,
        };

        // Create the email record
        await this.emailService.create(event.organization, createEmailDto);
        break;
      case EVENT_RECORD_TYPE.USER.WEDNESDAY_CHECK_IN:
        distributionString =
          await this.emailGenerationService.generateDistributionString({
            emailTemplateId: EMAIL_TEMPLATES.WEDNESDAY_CHECK_IN,
            data: {
              portalUrl: frontendUrl,
              numberOfAssignments: userAssignments.numberOfAssignments,
              pendingAssignmentsList: userAssignments.pendingAssignmentsList,
            },
          });

        createEmailDto = {
          userId: userId,
          createdByUserId: null,
          emailTemplateId: EMAIL_TEMPLATES.WEDNESDAY_CHECK_IN,
          processed: false,
          processingDateTime: new Date(),
          eventId: event.id,
          distributionString: distributionString,
          notificationString: '',
          acknowledged: true,
          emailStatusId: EMAIL_STATUS.WEDNESDAY_CHECK_IN,
        };

        // Create the email record
        await this.emailService.create(event.organization, createEmailDto);
        break;
      case EVENT_RECORD_TYPE.USER.END_OF_WEEK_CHECK_IN:
        distributionString =
          await this.emailGenerationService.generateDistributionString({
            emailTemplateId: EMAIL_TEMPLATES.END_OF_WEEK_CHECK_IN,
            data: {
              portalUrl: frontendUrl,
              numberOfAssignments: userAssignments.numberOfAssignments,
              pendingAssignmentsList: userAssignments.pendingAssignmentsList,
              completedAssignmentsList:
                userAssignments.completedAssignmentsList,
            },
          });

        createEmailDto = {
          userId: userId,
          createdByUserId: null,
          emailTemplateId: EMAIL_TEMPLATES.END_OF_WEEK_CHECK_IN,
          processed: false,
          processingDateTime: new Date(),
          eventId: event.id,
          distributionString: distributionString,
          notificationString: '',
          acknowledged: true,
          emailStatusId: EMAIL_STATUS.END_OF_WEEK_CHECK_IN,
        };

        // Create the email record
        await this.emailService.create(event.organization, createEmailDto);
        break;
    }
  }

  private async getUserAssignmentsData(userId: number): Promise<{
    numberOfAssignments: number;
    pendingAssignmentsList: string;
    completedAssignmentsList: string;
  }> {
    const assignments = await this.assignmentStatusRepository.find({
      where: {
        user: {
          id: userId,
        },
      },
      relations: [
        'assignment',
        'assignmentOverallStatusType',
        'submissionStatusType',
      ],
    });

    const pendingAssignments = assignments.filter((assignment) =>
      [
        SUBMISSION_STATUS_TYPE.WORKING,
        SUBMISSION_STATUS_TYPE.NOT_STARTED,
        SUBMISSION_STATUS_TYPE.FEEDBACK_RECEIVED,
      ].includes(Number(assignment.submissionStatusType.id)),
    );

    const completedAssignments = assignments.filter((assignment) =>
      [
        SUBMISSION_STATUS_TYPE.COMPLETE,
        SUBMISSION_STATUS_TYPE.SUBMITTED,
      ].includes(Number(assignment.submissionStatusType.id)),
    );

    return {
      numberOfAssignments: assignments.length,
      pendingAssignmentsList: this.generateHtmlList(pendingAssignments),
      completedAssignmentsList: this.generateHtmlList(completedAssignments),
    };
  }

  private generateHtmlList(assignments: AssignmentStatus[]): string {
    if (assignments.length === 0) {
      return 'No results';
    }

    const listItems = assignments
      .map((assignment) => `<li>${assignment.assignment.assignmentName}</li>`)
      .join('');

    return `<ul>${listItems}</ul>`;
  }
}
