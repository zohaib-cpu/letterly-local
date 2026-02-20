import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { Repository } from 'typeorm';
import { UserClassCoach } from '../../entities/user-class-coach.entity';
import { ClassService } from '../../../classes/services/classes.service';
import { User } from '../../entities/user.entity';
import { StatusDto } from '../../../common/dto/status.dto';
import { USER_TYPE } from '../../constants/user-type.constant';

@Injectable()
export class UserClassCoachService {
  constructor(
    @InjectRepository(UserClassCoach)
    private readonly userClassCoachRepository: Repository<UserClassCoach>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly classService: ClassService,
  ) {}

  async assignStudentClassCoach(
    organization: OrganizationDto,
    studentId: number,
    classId: number,
    coachId: number,
  ): Promise<StatusDto> {
    // Check if student exists
    const student = await this.userRepository.findOne({
      where: { id: studentId, organization: { id: organization.id } },
      relations: ['userType'],
    });

    if (!student) {
      throw new NotFoundException(`Student with ID "${studentId}" not found`);
    }

    // Validate student type
    if (Number(student.userType.id) !== USER_TYPE.STUDENT) {
      throw new BadRequestException('User is not a student');
    }

    // Check if coach exists
    const coach = await this.userRepository.findOne({
      where: { id: coachId, organization: { id: organization.id } },
      relations: ['userType'],
    });

    if (!coach) {
      throw new NotFoundException(`Coach with ID "${coachId}" not found`);
    }

    // Validate coach type
    if (Number(coach.userType.id) !== USER_TYPE.COACH) {
      throw new BadRequestException('User is not a coach');
    }

    // Check if class exists
    const classEntity = await this.classService.findOne(organization, classId);

    if (!classEntity) {
      throw new NotFoundException(`Class with ID "${classId}" not found`);
    }

    // Check if assignment already exists (ignore coach in the search)
    const existingAssignment = await this.userClassCoachRepository.findOne({
      where: {
        user: { id: studentId },
        class: { id: classId },
        organization: { id: organization.id },
      },
    });

    if (existingAssignment) {
      // Overwrite the coach
      existingAssignment.coach = { id: coachId } as any;
      await this.userClassCoachRepository.save(existingAssignment);
      return {
        status: true,
        details: 'Coach assignment updated for student in class',
      };
    }

    // Create new assignment
    const userClassCoach = this.userClassCoachRepository.create({
      organization: { id: organization.id },
      user: { id: studentId },
      class: { id: classId },
      coach: { id: coachId },
    });

    await this.userClassCoachRepository.save(userClassCoach);

    return {
      status: true,
      details: 'Student successfully assigned to class coach',
    };
  }
}
