import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { QueryResultDto } from './dto/query-result.dto';
import { RunQueryDto } from './dto/run-query.dto';
import {
  ColumnInfoDto,
  SchemaInfoDto,
  TableInfoDto,
} from './dto/schema-info.dto';

@Injectable()
export class SqlService {
  private readonly logger = new Logger(SqlService.name);

  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async runQuery(
    runQueryDto: RunQueryDto,
    userId: string,
  ): Promise<QueryResultDto> {
    const { query, params = [] } = runQueryDto;

    // Basic security checks
    this.validateQuery(query);

    const startTime = Date.now();

    try {
      this.logger.log(
        `Executing SQL query for user ${userId}: ${query.substring(0, 100)}...`,
      );

      const result = await this.dataSource.query(query, params);

      const executionTime = Date.now() - startTime;

      // Log the query execution for auditing
      await this.logQueryExecution(query, params, userId, executionTime, true);

      return {
        rows: result.rows || result,
        fields:
          result.fields?.map((field) => field.name) ||
          Object.keys(result[0] || {}),
        rowCount: result.rowCount || result.length || 0,
        executionTimeMs: executionTime,
      };
    } catch (error) {
      const executionTime = Date.now() - startTime;

      // Log the failed query execution
      await this.logQueryExecution(
        query,
        params,
        userId,
        executionTime,
        false,
        error.message,
      );

      this.logger.error(
        `SQL query execution failed for user ${userId}: ${error.message}`,
      );
      throw new BadRequestException(`Query execution failed: ${error.message}`);
    }
  }

  async getSchema(): Promise<SchemaInfoDto> {
    try {
      const query = `
        SELECT 
          t.table_name,
          c.column_name,
          c.data_type,
          c.is_nullable,
          c.column_default,
          c.character_maximum_length,
          c.numeric_precision,
          c.numeric_scale,
          col_description(pgc.oid, c.ordinal_position) as column_comment,
          obj_description(pgc.oid) as table_comment
        FROM information_schema.tables t
        LEFT JOIN information_schema.columns c ON t.table_name = c.table_name
        LEFT JOIN pg_class pgc ON pgc.relname = t.table_name
        WHERE t.table_schema = 'public' 
          AND t.table_type = 'BASE TABLE'
        ORDER BY t.table_name, c.ordinal_position;
      `;

      const result = await this.dataSource.query(query);

      // Group columns by table
      const tablesMap = new Map<string, TableInfoDto>();

      for (const row of result) {
        const tableName = row.table_name;

        if (!tablesMap.has(tableName)) {
          tablesMap.set(tableName, {
            name: tableName,
            columns: [],
            comment: row.table_comment,
          });
        }

        if (row.column_name) {
          const column: ColumnInfoDto = {
            name: row.column_name,
            type: this.formatDataType(row),
            nullable: row.is_nullable === 'YES',
            defaultValue: row.column_default,
            comment: row.column_comment,
          };

          tablesMap.get(tableName)!.columns.push(column);
        }
      }

      return {
        tables: Array.from(tablesMap.values()),
      };
    } catch (error) {
      this.logger.error(`Failed to get schema: ${error.message}`);
      throw new BadRequestException(
        `Failed to retrieve schema: ${error.message}`,
      );
    }
  }

  async getSampleQueries(): Promise<
    {
      category: string;
      queries: { name: string; query: string; description: string }[];
    }[]
  > {
    return [
      {
        category: 'Assignments',
        queries: [
          {
            name: 'All Active Assignments',
            query: `SELECT a.id, a."assignmentName", a."dueDate", a."active", a."draft" 
                    FROM assignment a 
                    WHERE a."deletedAt" IS NULL AND a."active" = true 
                    ORDER BY a."dueDate" ASC 
                    LIMIT 10`,
            description: 'Get all active assignments ordered by due date',
          },
          {
            name: 'Assignments by Status',
            query: `SELECT a.id, a."assignmentName", a."active", a."draft", a."publishingAllowed" 
                    FROM assignment a 
                    WHERE a."deletedAt" IS NULL 
                    ORDER BY a."createdAt" DESC 
                    LIMIT 10`,
            description: 'Get assignments with their status information',
          },
          {
            name: 'Assignments Due Soon',
            query: `SELECT a.id, a."assignmentName", a."dueDate", 
                           EXTRACT(DAYS FROM (a."dueDate" - NOW())) as days_until_due 
                    FROM assignment a 
                    WHERE a."deletedAt" IS NULL 
                      AND a."active" = true 
                      AND a."dueDate" BETWEEN NOW() AND NOW() + INTERVAL '7 days' 
                    ORDER BY a."dueDate" ASC`,
            description: 'Get assignments due within the next 7 days',
          },
        ],
      },
      {
        category: 'Submissions',
        queries: [
          {
            name: 'Recent Submissions',
            query: `SELECT s.id, s."submissionAt", u."firstName" || ' ' || u."lastName" as student_name, 
                           a."assignmentName", s."closed", s."published" 
                    FROM submission s 
                    JOIN "user" u ON s."studentId" = u.id 
                    JOIN assignment a ON s."assignmentId" = a.id 
                    WHERE s."deletedAt" IS NULL 
                    ORDER BY s."submissionAt" DESC 
                    LIMIT 10`,
            description:
              'Get the most recent submissions with student and assignment info',
          },
          {
            name: 'Submissions Awaiting Feedback',
            query: `SELECT s.id, s."submissionAt", s."feedbackDue", 
                           u."firstName" || ' ' || u."lastName" as student_name, 
                           a."assignmentName" 
                    FROM submission s 
                    JOIN "user" u ON s."studentId" = u.id 
                    JOIN assignment a ON s."assignmentId" = a.id 
                    WHERE s."deletedAt" IS NULL 
                      AND s."feedbackComplete" = false 
                      AND s."closed" = false 
                    ORDER BY s."feedbackDue" ASC 
                    LIMIT 10`,
            description: 'Get submissions that need feedback',
          },
        ],
      },
      {
        category: 'Users',
        queries: [
          {
            name: 'Active Users by Type',
            query: `SELECT u.id, u."firstName", u."lastName", ut."userTypeName" as user_type, 
                           o."organizationName" 
                    FROM "user" u 
                    JOIN user_type ut ON u."userTypeId" = ut.id 
                    JOIN organization o ON u."organizationId" = o.id 
                    WHERE u."deletedAt" IS NULL AND u."active" = true 
                    ORDER BY u."lastName", u."firstName" 
                    LIMIT 10`,
            description: 'Get active users with their type and organization',
          },
          {
            name: 'Recently Registered Users',
            query: `SELECT u.id, u."firstName", u."lastName", ut."userTypeName" as user_type, 
                           o."organizationName", u."createdAt" 
                    FROM "user" u 
                    JOIN user_type ut ON u."userTypeId" = ut.id 
                    JOIN organization o ON u."organizationId" = o.id 
                    WHERE u."deletedAt" IS NULL 
                      AND u."createdAt" >= NOW() - INTERVAL '30 days' 
                    ORDER BY u."createdAt" DESC 
                    LIMIT 10`,
            description: 'Get users registered in the last 30 days',
          },
        ],
      },
      {
        category: 'Analytics',
        queries: [
          {
            name: 'Assignment Statistics',
            query: `SELECT o."organizationName", 
                           COUNT(a.id) as total_assignments, 
                           COUNT(CASE WHEN a."active" = true THEN 1 END) as active_assignments 
                    FROM organization o 
                    LEFT JOIN class_topic ct ON o.id = ct."organizationId" 
                    LEFT JOIN assignment a ON ct.id = a."classTopicId" 
                    WHERE o."deletedAt" IS NULL AND a."deletedAt" IS NULL 
                    GROUP BY o.id, o."organizationName" 
                    ORDER BY total_assignments DESC 
                    LIMIT 10`,
            description: 'Get assignment statistics by organization',
          },
          {
            name: 'Submission Statistics',
            query: `SELECT a."assignmentName", 
                           COUNT(s.id) as total_submissions, 
                           COUNT(CASE WHEN s."published" = true THEN 1 END) as published_submissions 
                    FROM assignment a 
                    LEFT JOIN submission s ON a.id = s."assignmentId" 
                    WHERE a."deletedAt" IS NULL AND s."deletedAt" IS NULL 
                    GROUP BY a.id, a."assignmentName" 
                    ORDER BY total_submissions DESC 
                    LIMIT 10`,
            description: 'Get submission statistics by assignment',
          },
        ],
      },
    ];
  }

  private validateQuery(query: string): void {
    const trimmedQuery = query.trim();

    // Ensure query is not empty
    if (!trimmedQuery) {
      throw new BadRequestException('Query cannot be empty');
    }

    // Block dangerous operations using statement boundary matching
    const dangerousPatterns = [
      {
        pattern: /(^|\s|;)\s*DROP\s+(TABLE|DATABASE|INDEX|VIEW|SCHEMA)\b/i,
        name: 'DROP',
      },
      { pattern: /(^|\s|;)\s*TRUNCATE\s+TABLE\b/i, name: 'TRUNCATE' },
      { pattern: /(^|\s|;)\s*ALTER\s+(TABLE|DATABASE)\b/i, name: 'ALTER' },
      {
        pattern: /(^|\s|;)\s*CREATE\s+(TABLE|DATABASE|INDEX|VIEW|SCHEMA)\b/i,
        name: 'CREATE',
      },
      { pattern: /(^|\s|;)\s*GRANT\b/i, name: 'GRANT' },
      { pattern: /(^|\s|;)\s*REVOKE\b/i, name: 'REVOKE' },
      { pattern: /(^|\s|;)\s*EXEC\b/i, name: 'EXEC' },
      { pattern: /(^|\s|;)\s*EXECUTE\b/i, name: 'EXECUTE' },
      { pattern: /(^|\s|;)\s*CALL\b/i, name: 'CALL' },
    ];

    for (const { pattern, name } of dangerousPatterns) {
      if (pattern.test(trimmedQuery)) {
        throw new BadRequestException(
          `Query contains dangerous keyword '${name}'. Only SELECT, INSERT, UPDATE, and DELETE operations are allowed.`,
        );
      }
    }
  }

  private formatDataType(row: any): string {
    let dataType = row.data_type;

    // Add length/precision information for certain types
    if (row.character_maximum_length) {
      dataType += `(${row.character_maximum_length})`;
    } else if (row.numeric_precision) {
      if (row.numeric_scale) {
        dataType += `(${row.numeric_precision},${row.numeric_scale})`;
      } else {
        dataType += `(${row.numeric_precision})`;
      }
    }

    return dataType;
  }

  private async logQueryExecution(
    query: string,
    params: any[],
    userId: string,
    executionTime: number,
    success: boolean,
    errorMessage?: string,
  ): Promise<void> {
    try {
      // Log to console for now - in production, you might want to store in database
      this.logger.log({
        userId,
        query: query.substring(0, 500), // Truncate for logging
        params,
        executionTime,
        success,
        errorMessage,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      this.logger.error(`Failed to log query execution: ${error.message}`);
    }
  }
}
