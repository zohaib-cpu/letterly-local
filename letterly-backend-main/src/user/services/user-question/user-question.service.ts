import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { plainToInstance } from 'class-transformer';
import { UserQuestion } from '../../entities/user-question.entity';
import { UserQuestionDto } from '../../dto/onboarding/user-question.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { SearchUserQuestionDto } from '../../dto/onboarding/search-user-question.dto';
import { EnumDto } from '../../../common/dto/enum.dto';

@Injectable()
export class UserQuestionService {
  constructor(
    @InjectRepository(UserQuestion)
    private readonly userQuestionRepository: Repository<UserQuestion>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: SearchUserQuestionDto,
  ): Promise<PageDto<UserQuestionDto>> {
    const queryBuilder =
      this.userQuestionRepository.createQueryBuilder('userQuestion');

    queryBuilder
      .orderBy('userQuestion.id', pageOptionsDto.order)
      .innerJoinAndSelect('userQuestion.organization', 'organization')
      .innerJoinAndSelect('userQuestion.language', 'language')
      .innerJoinAndSelect('userQuestion.userType', 'userType')
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    queryBuilder.where('userQuestion.organizationId = :organization', {
      organization: organization.id,
    });

    queryBuilder.andWhere('userQuestion.languageId = :language', {
      language: this.languageContext.getID(),
    });

    if (pageOptionsDto.userType) {
      queryBuilder.andWhere('userQuestion.userTypeId = :userType', {
        userType: pageOptionsDto.userType,
      });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    // Transform possibleAnswers from string[] to EnumDto[]
    const transformedEntities = entities.map((entity) => {
      // Create a copy of the entity
      const transformedEntity = { ...entity };

      // Convert possible answers to EnumDto objects
      if (entity.possibleAnswers && entity.possibleAnswers.length > 0) {
        (transformedEntity.possibleAnswers as unknown as EnumDto[]) =
          entity.possibleAnswers.map((answer, index) => ({
            id: index,
            name: answer,
            display: answer,
          }));
      }

      return transformedEntity;
    });

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      UserQuestionDto,
      plainToInstance(UserQuestionDto, transformedEntities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
