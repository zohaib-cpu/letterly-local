import { Injectable } from '@nestjs/common';
import { LanguageContext } from '../languages/services/language-context.service';
import { SearchDto } from './dto/search-query.dto';
import { AssignmentService } from '../assignments/services/assignment/assignment.service';
import { Assignment } from '../assignments/entities/assignment.entity';
import { SelectQueryBuilder } from 'typeorm';
import { PageDto } from '../common/dto/page.dto';
import { PageMetaDto } from '../common/dto/page-meta.dto';
import { SearchResultDto } from './dto/search-result.dto';
import { Classes } from '../classes/entities/classes.entity';
import { ClassService } from '../classes/services/classes.service';
import { GLOBAL_SEARCH_FIELDS } from './constants/filters.constant';

@Injectable()
export class SearchService {
  constructor(
    private readonly languageContext: LanguageContext,
    private readonly assignmentService: AssignmentService,
    private readonly classesService: ClassService,
  ) {}

  async getGlobalSearchFields() {
    const globalSearchFields = Object.keys(GLOBAL_SEARCH_FIELDS).filter((v) =>
      isNaN(Number(v)),
    );

    return globalSearchFields.map((name) => ({
      id: GLOBAL_SEARCH_FIELDS[name],
      name,
      display: name.charAt(0) + name.slice(1).toLowerCase(),
    }));
  }

  async search(
    userId: number,
    userTypeId: number,
    organizationId: number,
    pageOptionsDto: SearchDto,
  ): Promise<PageDto<SearchResultDto>> {
    const langId = this.languageContext.getLanguage().id;

    const queries: SelectQueryBuilder<any>[] = [];
    const counts: Promise<number>[] = [];
    const results: SearchResultDto[] = [];

    // If no globalSearch specified or if it includes assignments
    if (
      !pageOptionsDto.globalSearch ||
      Number(pageOptionsDto.globalSearch) === GLOBAL_SEARCH_FIELDS.ASSIGNMENTS
    ) {
      const assignmentsQuery = await this.queryForAssignments(
        userId,
        userTypeId,
        organizationId,
        langId,
        pageOptionsDto.search,
      );
      queries.push(assignmentsQuery);
      counts.push(assignmentsQuery.getCount());
    }

    // If no globalSearch specified or if it includes classes
    if (
      !pageOptionsDto.globalSearch ||
      Number(pageOptionsDto.globalSearch) === GLOBAL_SEARCH_FIELDS.CLASSES
    ) {
      const classesQuery = await this.queryForClasses(
        userId,
        userTypeId,
        organizationId,
        langId,
        pageOptionsDto.search,
      );
      queries.push(classesQuery);
      counts.push(classesQuery.getCount());
    }

    // Get all counts
    const itemCounts = await Promise.all(counts);
    const itemCount = itemCounts.reduce((sum, count) => sum + count, 0);

    // Execute queries without pagination first to get all results
    const allResults = await Promise.all(queries.map((q) => q.getMany()));

    // Parse and combine all results
    let index = 0;
    if (
      !pageOptionsDto.globalSearch ||
      Number(pageOptionsDto.globalSearch) === GLOBAL_SEARCH_FIELDS.ASSIGNMENTS
    ) {
      results.push(
        ...(await this.parseAssignmentsForSearchQuery(allResults[index++])),
      );
    }
    if (
      !pageOptionsDto.globalSearch ||
      Number(pageOptionsDto.globalSearch) === GLOBAL_SEARCH_FIELDS.CLASSES
    ) {
      results.push(
        ...(await this.parseClassesForSearchQuery(allResults[index++])),
      );
    }

    // Sort all results by createdAt
    results.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    // Apply pagination to combined results
    const start = pageOptionsDto.skip;
    const end = start + pageOptionsDto.take;
    const paginatedResults = results.slice(start, end);

    const pageMetaDto = new PageMetaDto({
      pageOptionsDto,
      itemCount,
    });

    return new PageDto(SearchResultDto, paginatedResults, pageMetaDto);
  }

  // Assignments
  async queryForAssignments(
    userId: number,
    userTypeId: number,
    organizationId: number,
    langId: number,
    query: string,
  ): Promise<SelectQueryBuilder<Assignment>> {
    const assignmentsQueryBuilder =
      this.assignmentService.searchQueryForAssignments(
        userId,
        userTypeId,
        organizationId,
        langId,
      );

    if (query) {
      assignmentsQueryBuilder.andWhere(
        'assignment."assignmentName" ILIKE :query OR assignment."assignmentInstructions" ILIKE :query OR assignment."assignmentDescription" ILIKE :query',
        {
          query: `%${query}%`,
        },
      );
    }

    return assignmentsQueryBuilder;
  }

  async parseAssignmentsForSearchQuery(
    assignments: Assignment[],
  ): Promise<SearchResultDto[]> {
    return assignments.map((assignment) => ({
      id: assignment.id,
      assignmentId: assignment?.id,
      classId: assignment.classTopic?.class?.id,
      classTopicId: assignment.classTopic?.id,
      name: assignment.assignmentName,
      details: null,
      type: 'assignment',
      createdAt: assignment.createdAt,
    }));
  }

  // Classes
  async queryForClasses(
    userId: number,
    userTypeId: number,
    organizationId: number,
    langId: number,
    query: string,
  ): Promise<SelectQueryBuilder<Classes>> {
    const classesQueryBuilder = this.classesService.searchQueryForClasses(
      userId,
      userTypeId,
      organizationId,
      langId,
    );

    if (query) {
      classesQueryBuilder.andWhere(
        'class."className" ILIKE :query OR class.description ILIKE :query',
        {
          query: `%${query}%`,
        },
      );
    }

    return classesQueryBuilder;
  }

  async parseClassesForSearchQuery(
    classes: Classes[],
  ): Promise<SearchResultDto[]> {
    return classes.map((item) => ({
      id: item.id,
      classId: item.id,
      assignmentId: null,
      classTopicId: null,
      name: item.className,
      details: item.classType?.classType,
      type: 'class',
      createdAt: item.createdAt,
    }));
  }
}
