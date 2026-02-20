import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { addDays } from 'date-fns';
import { AssignmentDto } from '../../assignments/dto/assignment/assignment.dto';
import { SubmissionDto } from '../../assignments/dto/submission/submission.dto';
import { AssignmentService } from '../../assignments/services/assignment/assignment.service';
import { SubmissionService } from '../../assignments/services/submission/submission.service';
import { UserReq } from '../../auth/types/user-req.type';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { ClassService } from '../../classes/services/classes.service';
import { Order } from '../../common/constants/order.constant';
import { NotificationsService } from '../../notifications/notifications.service';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { StatisticsService } from '../../statistics/statistics.service';
import { CalendarNotificationDto } from '../dto/calendar-notification.dto';
import { CalendarDto } from '../dto/calendar.dto';
import { StudentDashboardDto } from '../dto/student-dashboard.dto';
import { EventsService } from '../../events/services/events.service';
import { Submission } from '../../assignments/entities/submission.entity';
import { Assignment } from '../../assignments/entities/assignment.entity';
import { CacheManagerService } from '../../cache/cache.service';
@Injectable()
export class StudentService {
  private readonly cacheDuration = 3600;

  constructor(
    private readonly cacheManager: CacheManagerService,
    private readonly submissionService: SubmissionService,
    private readonly classService: ClassService,
    private readonly assignmentService: AssignmentService,
    private readonly notificationsService: NotificationsService,
    private readonly statisticsService: StatisticsService,
    private readonly eventsService: EventsService,
  ) {}

  async studentDashboard(
    organization: OrganizationDto,
    user: UserReq,
  ): Promise<StudentDashboardDto> {
    const studentId = user?.studentId ? Number(user?.studentId) : user?.id;

    return plainToInstance(
      StudentDashboardDto,
      {
        // calendar: await this.getCalendar(organization, user.id),
        // upcomingAssignments: await this.getUpcomingAssignments(
        //   organization,
        //   user.id,
        // ),
        feedback: await this.getFeedback(organization, studentId),
        recentlyCompleted: await this.getRecentlyCompleted(
          organization,
          studentId,
        ),
        // insights: await this.getInsights(organization, user.id),
        // myClasses: await this.getMyClasses(organization, user.id),
        recentlyPublished: await this.getRecentlyPublished(
          organization,
          studentId,
        ),
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async getCalendar(
    organization: OrganizationDto,
    userId: number,
    dueDateFrom: string,
    dueDateTo: string,
  ): Promise<CalendarDto[]> {
    const key = this.cacheKey(
      organization.id,
      userId,
      `calendar-${dueDateFrom}-${dueDateTo}`,
    );

    const cachedData = await this.cacheManager.get<CalendarDto[]>(key);

    if (cachedData) {
      return cachedData;
    }

    const assignments = await this.assignmentService.findAllForStudentV2(
      organization,
      { dueDateFrom, dueDateTo, skip: 0, take: 50 },
      false,
    );

    const assignmentsByDate: CalendarDto[] = assignments?.data?.reduce(
      (acc, assignment) => {
        const date = assignment.dueDate.toISOString().split('T')[0];
        const existingDateIndex = acc.findIndex((item) => item.date === date);
        if (existingDateIndex !== -1) {
          acc[existingDateIndex].notifications.push(
            plainToInstance(
              CalendarNotificationDto,
              {
                notification: assignment.assignmentName,
                badgeName: 'Due date',
                className: assignment?.class?.className,
                topicName: assignment?.classTopic?.topic?.topicName,
                assignmentName: assignment?.assignmentName,
                classId: assignment?.class?.id,
                classTopicId: assignment?.classTopic?.id,
                assignmentId: assignment?.id,
                from: 'assignment-service-v1',
              },
              {
                excludeExtraneousValues: true,
              },
            ),
          );
        } else {
          acc.push({
            date,
            notifications: [
              plainToInstance(
                CalendarNotificationDto,
                {
                  notification: assignment.assignmentName,
                  badgeName: 'Due date',
                  className: assignment?.class?.className,
                  topicName: assignment?.classTopic?.topic?.topicName,
                  assignmentName: assignment?.assignmentName,
                  classId: assignment?.class?.id,
                  classTopicId: assignment?.classTopic?.id,
                  assignmentId: assignment?.id,
                  from: 'assignment-service-v2',
                },
                {
                  excludeExtraneousValues: true,
                },
              ),
            ],
          });
        }
        return acc;
      },
      [],
    );

    const notifications = await this.notificationsService.findUserNotifications(
      userId,
      {
        createdFrom: dueDateFrom,
        createdTo: dueDateTo,
        skip: 0,
        take: 50,
      },
      organization,
    );

    for await (const notification of notifications?.data) {
      notification.data = await this.eventsService.loadDataForEvent(
        notification?.event?.id,
      );
    }

    const notificationsByDate: CalendarDto[] = notifications?.data?.reduce(
      (acc, notification) => {
        const date = notification.processingDateTime
          .toISOString()
          .split('T')[0];
        const existingDateIndex = acc.findIndex((item) => item.date === date);
        if (existingDateIndex !== -1) {
          if (notification.data instanceof Submission) {
            acc[existingDateIndex].notifications.push(
              plainToInstance(
                CalendarNotificationDto,
                {
                  eventId: notification.event?.id,
                  emailId: notification.id,
                  notification: notification.notificationString,
                  badgeName: notification?.emailStatus?.emailStatus,
                  className:
                    notification.data?.assignment?.classTopic?.class?.className,
                  classId: notification.data?.assignment?.classTopic?.class?.id,
                  classTopicId: notification.data?.assignment?.classTopic?.id,
                  topicName:
                    notification.data?.assignment?.classTopic?.topic?.topicName,
                  assignmentName: notification.data?.assignment?.assignmentName,
                  assignmentId: notification.data?.assignment?.id,
                  from: 'notification-service-submission-v1',
                },
                {
                  excludeExtraneousValues: true,
                },
              ),
            );
          } else if (notification.data instanceof Assignment) {
            acc[existingDateIndex].notifications.push(
              plainToInstance(
                CalendarNotificationDto,
                {
                  eventId: notification.event?.id,
                  emailId: notification.id,
                  notification: notification.notificationString,
                  badgeName: notification?.emailStatus?.emailStatus,
                  className: notification.data?.classTopic?.class?.className,
                  classId: notification.data?.classTopic?.class?.id,
                  classTopicId: notification.data?.classTopic?.id,
                  topicName: notification.data?.classTopic?.topic?.topicName,
                  assignmentName: notification.data?.assignmentName,
                  assignmentId: notification.data?.id,
                  from: 'notification-service-assignment-v1',
                },
                {
                  excludeExtraneousValues: true,
                },
              ),
            );
          } else {
            acc[existingDateIndex].notifications.push(
              plainToInstance(
                CalendarNotificationDto,
                {
                  eventId: notification.event?.id,
                  emailId: notification.id,
                  notification: notification.notificationString,
                  badgeName: notification?.emailStatus?.emailStatus,
                  className:
                    notification.data?.assignment?.classTopic?.class
                      ?.className ||
                    notification.data?.classTopic?.class?.className,
                  classId:
                    notification.data?.assignment?.classTopic?.class?.id ||
                    notification.data?.classTopic?.class?.id,
                  classTopicId:
                    notification.data?.assignment?.classTopic?.id ||
                    notification.data?.classTopic?.id,
                  topicName: notification.data?.classTopic?.topic?.topicName,
                  assignmentName: notification.data?.assignmentName,
                  assignmentId: notification.data?.id,
                  from: 'notification-service-other-v1',
                },
                {
                  excludeExtraneousValues: true,
                },
              ),
            );
          }
        } else {
          if (notification.data instanceof Submission) {
            acc.push({
              date,
              notifications: [
                plainToInstance(CalendarNotificationDto, {
                  eventId: notification.event?.id,
                  emailId: notification.id,
                  notification: notification.notificationString,
                  badgeName: notification?.emailStatus?.emailStatus,
                  className:
                    notification.data?.assignment?.classTopic?.class?.className,
                  classId: notification.data?.assignment?.classTopic?.class?.id,
                  classTopicId: notification.data?.assignment?.classTopic?.id,
                  topicName:
                    notification.data?.assignment?.classTopic?.topic?.topicName,
                  assignmentName: notification.data?.assignment?.assignmentName,
                  assignmentId: notification.data?.id,
                  from: 'notification-service-submission-v2',
                }),
              ],
            });
          } else if (notification.data instanceof Assignment) {
            acc.push({
              date,
              notifications: [
                plainToInstance(CalendarNotificationDto, {
                  eventId: notification.event?.id,
                  emailId: notification.id,
                  notification: notification.notificationString,
                  badgeName: notification?.emailStatus?.emailStatus,
                  className: notification.data?.classTopic?.class?.className,
                  classId: notification.data?.classTopic?.class?.id,
                  classTopicId: notification.data?.classTopic?.id,
                  topicName: notification.data?.classTopic?.topic?.topicName,
                  assignmentName: notification.data?.assignmentName,
                  assignmentId: notification.data?.id,
                  from: 'notification-service-assignment-v2',
                }),
              ],
            });
          } else {
            acc.push({
              date,
              notifications: [
                plainToInstance(CalendarNotificationDto, {
                  eventId: notification.event?.id,
                  emailId: notification.id,
                  notification: notification.notificationString,
                  badgeName: notification?.emailStatus?.emailStatus,
                  className:
                    notification.data?.assignment?.classTopic?.class
                      ?.className ||
                    notification.data?.classTopic?.class?.className,
                  classId:
                    notification.data?.assignment?.classTopic?.class?.id ||
                    notification.data?.classTopic?.class?.id,
                  classTopicId:
                    notification.data?.assignment?.classTopic?.id ||
                    notification.data?.classTopic?.id,
                  topicName: notification.data?.classTopic?.topic?.topicName,
                  assignmentName: notification.data?.assignmentName,
                  assignmentId: notification.data?.id,
                  from: 'notification-service-other-v2',
                }),
              ],
            });
          }
        }
        return acc;
      },
      [],
    );

    const output = [...assignmentsByDate, ...notificationsByDate];

    await this.cacheManager.set(key, output, this.cacheDuration);

    return output;
  }

  async getCalendarAssignments(
    organization: OrganizationDto,
    userId: number,
  ): Promise<any> {
    const key = this.cacheKey(
      organization.id,
      userId,
      `dashboard-calendar-assignments`,
    );

    const cachedData = await this.cacheManager.get<AssignmentDto[]>(key);

    if (cachedData) {
      return cachedData;
    }

    const assignments = await this.assignmentService.findAllForStudentV2(
      organization,
      {
        page: 1,
        take: 50,
        skip: 0,
        active: true,
        order: Order.DESC,
        assignmentStatus: null,
        closed: false,
        dueDateFrom: new Date().toISOString(),
        dueDateTo: addDays(new Date(), 14).toISOString(),
      },
      false,
    );

    await this.cacheManager.set(key, assignments.data, this.cacheDuration);

    return assignments.data;
  }

  async getUpcomingAssignments(
    organization: OrganizationDto,
    userId: number,
    take: number = 3,
    dueDateTo?: string,
  ): Promise<any> {
    const key = this.cacheKey(
      organization.id,
      userId,
      `upcomingAssignments-${take}-${dueDateTo}`,
    );

    const cachedData = await this.cacheManager.get<AssignmentDto[]>(key);

    if (cachedData) {
      return cachedData;
    }

    const assignments = await this.assignmentService.findAllForStudentV2(
      organization,
      {
        page: 1,
        take,
        skip: 0,
        active: true,
        order: Order.DESC,
        assignmentStatus: null,
        dueDateFrom: new Date().toISOString(),
        ...(dueDateTo && { dueDateTo }),
      },
      false,
    );

    await this.cacheManager.set(key, assignments.data, this.cacheDuration);

    return assignments.data;
  }

  async getFeedback(
    organization: OrganizationDto,
    userId: number,
  ): Promise<any> {
    const key = this.cacheKey(organization.id, userId, 'feedback');

    const cachedData = await this.cacheManager.get<SubmissionDto[]>(key);

    if (cachedData) {
      return cachedData;
    }

    const feedback = await this.submissionService.findAllRecentFeedback(
      organization,
      userId,
      1,
    );

    await this.cacheManager.set(key, feedback, this.cacheDuration);

    return feedback;
  }

  async getRecentlyCompleted(
    organization: OrganizationDto,
    userId: number,
  ): Promise<any> {
    const key = this.cacheKey(organization.id, userId, 'recentlyCompleted');

    const cachedData = await this.cacheManager.get<SubmissionDto[]>(key);

    if (cachedData) {
      return cachedData;
    }

    const submission = await this.submissionService.findAllRecentlyCompleted(
      organization,
      userId,
      1,
    );
    await this.cacheManager.set(key, submission, this.cacheDuration);

    return submission;
  }

  async getInsights(
    organization: OrganizationDto,
    userId: number,
  ): Promise<any> {
    const key = this.cacheKey(organization.id, userId, 'insights');

    const cachedData = await this.cacheManager.get<any>(key);

    if (cachedData) {
      return cachedData;
    }

    const insights = await this.statisticsService.getAggregatedStatistics(
      organization,
      [userId],
      [],
      {
        dateFrom: addDays(new Date(), -30),
        dateTo: new Date(),
        classIds: [],
      },
    );

    await this.cacheManager.set(key, insights, this.cacheDuration);

    return insights;
  }

  async getMyClasses(
    organization: OrganizationDto,
    userId: number,
  ): Promise<any> {
    const key = this.cacheKey(organization.id, userId, 'myClasses');

    const cachedData = await this.cacheManager.get<ClassDto[]>(key);

    if (cachedData) {
      return cachedData;
    }

    const classes = await this.classService.findAllForStudent(organization, {
      active: true,
      closed: false,
      page: 1,
      take: 2,
      skip: 0,
    });

    await this.cacheManager.set(key, classes.data, this.cacheDuration);

    return classes.data;
  }

  async getRecentlyPublished(
    organization: OrganizationDto,
    userId: number,
  ): Promise<SubmissionDto[]> {
    const key = this.cacheKey(organization.id, userId, 'recentlyPublished');

    const cachedData = await this.cacheManager.get<SubmissionDto[]>(key);

    if (cachedData) {
      return cachedData;
    }

    const submission = await this.submissionService.findAllRecentlyPublished(
      organization,
      userId,
    );

    await this.cacheManager.set(key, submission, this.cacheDuration);

    return submission;
  }

  private cacheKey(organization: number, userId: number, key: string): string {
    return `dashboard:students:${organization}:${userId}:${key}`;
  }
}
