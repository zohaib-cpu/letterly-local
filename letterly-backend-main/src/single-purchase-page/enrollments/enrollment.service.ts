import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EnrollmentService } from '../../programs/services/enrollment.service';
import { SppStudentEnrollDto } from './dto/student-enroll.dto';
import { OrganizationService } from '../../organizations/services/organization.service';
import { StatusDto } from '../../common/dto/status.dto';
import { UserService } from '../../user/services/user/user.service';
import { UserLinkService } from '../../user/services/user-link/user-link.service';
import { UserPaymentService } from '../../user/services/user-payment/user-payment.service';

@Injectable()
export class SspEnrollmentsService {
  constructor(
    private readonly enrollmentService: EnrollmentService,
    private readonly organizationService: OrganizationService,
    private readonly userService: UserService,
    private readonly userLinkService: UserLinkService,
    private readonly userPaymentService: UserPaymentService,
  ) {}

  async create(studentEnrollDto: SppStudentEnrollDto): Promise<StatusDto> {
    // Sleep for 500ms
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const { studentId, parentId, organizationId } = studentEnrollDto;

    const organization = await this.organizationService.findOne(
      Number(organizationId),
    );

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    // Make sure that student is linked to parent
    const student = await this.userService.findOne(studentId, undefined, false);
    const parent = await this.userService.findOne(parentId, undefined, false);

    if (!student) {
      throw new NotFoundException(
        'We could not find your student record. Please contact support for assistance',
      );
    }

    if (!parent) {
      throw new NotFoundException(
        'We could not find your parent record. Please contact support for assistance',
      );
    }

    // Make sure that parent is linked to student
    const guardiansId = await this.userLinkService.getGuardiansId(
      studentId,
      true,
    );

    if (!Object.values(guardiansId).includes(parentId.toString())) {
      throw new BadRequestException(
        'Your profile is not linked to the student, please contact support for assistance',
      );
    }

    let payment = await this.userPaymentService.findOne(
      studentEnrollDto.paymentId,
    );

    if (!payment) {
      throw new NotFoundException(
        'We could not find your payment record. Please contact support for assistance',
      );
    }

    // Retry mechanism for pending payments
    let retryCount = 0;

    const maxRetries = 3;
    const retryDelay = 1500; // 1 second

    while (payment.paymentPending && retryCount < maxRetries) {
      await new Promise((resolve) => setTimeout(resolve, retryDelay));
      payment = await this.userPaymentService.findOne(
        studentEnrollDto.paymentId,
      );
      retryCount++;
    }

    if (payment.paymentPending) {
      throw new BadRequestException(
        'Payment is still pending after retries, please contact support for assistance',
      );
    }

    try {
      await this.enrollmentService.enrollStudentToCourse(
        studentEnrollDto,
        organization,
      );

      return {
        status: true,
        details: 'Student enrolled to course successfully.',
      };
    } catch (error) {
      throw error;
    }
  }
}
