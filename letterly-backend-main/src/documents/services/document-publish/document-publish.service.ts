import { HttpService } from '@nestjs/axios';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { Agent } from 'https';
import { JSDOM } from 'jsdom';
import * as mammoth from 'mammoth';
import { firstValueFrom } from 'rxjs';
import { DataSource, In, Repository } from 'typeorm';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../../assignments/constants/assignment-overall-status-type.constant';
import { AssignmentStatus } from '../../../assignments/entities/assignment-status.entity';
import { Assignment } from '../../../assignments/entities/assignment.entity';
import { Submission } from '../../../assignments/entities/submission.entity';
import { AwsS3Service } from '../../../aws/services/s3.service';
import { DB_TABLES } from '../../../config/db-tables';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { UserContext } from '../../../user/services/user/user-context.service';
import { decrypt } from '../../../util/encryption.util';
import { DOCUMENT_ACCESS_PERMISSION } from '../../constants/document-access-permission.constant';
import { DOCUMENT_LINK_ID_TYPE } from '../../constants/document-link-id-type.constant';
import { DOCUMENT_TAG_FIELD_TYPE } from '../../constants/document-tag-field-type.constant';
import { DOCUMENT_TAG_TYPE } from '../../constants/document-tag-type.constant';
import { DocumentPublishDto } from '../../dto/document-publish/document-publish.dto';
import { DocumentTagDto } from '../../dto/document-tag/document-tag.dto';
import { DocumentDto } from '../../dto/document/document.dto';
import { DocumentTag } from '../../entities/document-tag.entity';
import { Document } from '../../entities/document.entity';
import { DocumentTagTypeService } from '../document-tag-type/document-tag-type.service';
import { DocumentTagService } from '../document-tag/document-tag.service';
import { DocumentService } from '../document/document.service';
const { DOMParser } = new JSDOM().window;

export interface ParsedDocumentContent {
  type: 'paragraph' | 'heading' | 'image' | 'blockquote';
  value: string;
  level?: number; // For headings
  imageUrl?: string; // For images
}

export interface ParsedDocument {
  title?: string;
  author?: string;
  authorId?: number;
  date?: string;
  content: ParsedDocumentContent[];
  tags?: { [key: string]: string | DocumentDto };
}

export interface WordPressData {
  title: string | DocumentDto;
  content: ParsedDocumentContent[];
  documentId?: number;
  [key: string]: any;
}

@Injectable()
export class DocumentPublishService {
  constructor(
    @InjectRepository(Document)
    private documentRepository: Repository<Document>,
    @InjectRepository(Submission)
    private submissionRepository: Repository<Submission>,
    @InjectRepository(DocumentTag)
    private documentTagRepository: Repository<DocumentTag>,
    private readonly s3Service: AwsS3Service,
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly documentTagService: DocumentTagService,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    private readonly documentService: DocumentService,
    private readonly documentTagTypeService: DocumentTagTypeService,
    private readonly userContext: UserContext,
    @InjectDataSource() private dataSource: DataSource,
    @InjectRepository(AssignmentStatus)
    private readonly assignmentStatusRepository: Repository<AssignmentStatus>,
  ) {}

  async publishDocument(
    organization: OrganizationDto,
    ownerId: number,
    documentPublishDto: DocumentPublishDto,
    files?: { [key: string]: Express.Multer.File[] },
  ): Promise<DocumentTagDto[]> {
    const tags = documentPublishDto.documentTags;

    // Get all document tag types in one query
    const documentTagTypes = await this.documentTagTypeService.findByIds(
      tags.map((tag) => tag.documentTagTypeId),
    );

    // Start transaction here for the write operations
    const queryRunner =
      this.documentTagRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();
    await queryRunner.query('SET LOCAL statement_timeout = 60000');

    try {
      const submissionDocumentId =
        await this.documentService.getDocumentIdForSubmission(ownerId);

      // To be on the safe side, we need to cleanup tags if they already exist
      await queryRunner.manager.delete(DocumentTag, {
        ownerId: submissionDocumentId || ownerId,
        documentTagType: {
          id: In(tags.map((tag) => tag.documentTagTypeId)),
        },
      });

      const createdTags = await Promise.all(
        tags.map(async (tag, index) => {
          try {
            const tagType = documentTagTypes.find(
              (type) => Number(type.id) === Number(tag.documentTagTypeId),
            );

            if (!tagType) {
              throw new BadRequestException(
                `Document tag type ${tag.documentTagTypeId} not found`,
              );
            }

            let metaDataValue = tag.metaDataValue;

            if (
              metaDataValue?.filesToUpload &&
              metaDataValue?.filesToUpload.length === 0
            ) {
              metaDataValue = null;
            }

            if (
              Number(tagType.fieldType?.id) === DOCUMENT_TAG_FIELD_TYPE.IMAGE &&
              metaDataValue !== null &&
              metaDataValue !== undefined &&
              metaDataValue !== '' &&
              isNaN(Number(metaDataValue))
            ) {
              const fileKey = `documentTags[${Number(tag.documentTagTypeId)}]`;
              const file = files?.[fileKey]?.[0];

              if (!file) {
                throw new BadRequestException(
                  `File for tag ${Number(tag.documentTagTypeId)} not found and no existing image ID provided`,
                );
              }

              const document = await this.documentService.uploadInternalFile(
                organization,
                file,
                {
                  published: true,
                  file: file,
                  title: file.originalname,
                },
                DOCUMENT_ACCESS_PERMISSION.PUBLIC,
                null,
                ownerId,
              );

              metaDataValue = String(document.id);
            }

            return await this.documentTagService.create(
              {
                ownerId: submissionDocumentId || ownerId,
                documentTagTypeId: tag.documentTagTypeId,
                documentLinkIdTypeId: DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
                userId: this.userContext.getID(),
                metaDataValue:
                  this.documentTagService.formatDocumentTagMetaDataValue(
                    metaDataValue,
                    tagType.fieldType?.id,
                  ),
              },
              queryRunner,
            );
          } catch (error) {
            throw new InternalServerErrorException(
              `Error creating tag ${index} for document ${tag.documentTagTypeId}: ${error.message}`,
            );
          }
        }),
      );

      await queryRunner.commitTransaction();

      // Publish submission to WordPress
      await this.publishSubmissionToWordPress(organization, ownerId);

      return createdTags;
    } catch (error) {
      if (queryRunner?.isTransactionActive) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async updateDocument(
    organization: OrganizationDto,
    ownerId: number,
    documentPublishDto: DocumentPublishDto,
    files?: { [key: string]: Express.Multer.File[] },
  ): Promise<DocumentTagDto[]> {
    const tags = documentPublishDto.documentTags;

    // Get all document tag types in one query
    const documentTagTypes = await this.documentTagTypeService.findByIds(
      tags.map((tag) => tag.documentTagTypeId),
    );

    // Get existing tags for this owner
    const existingTags = await this.documentTagService.findAllByOwner(
      organization,
      ownerId,
      DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
    );

    const submissionDocumentId =
      await this.documentService.getDocumentIdForSubmission(ownerId);

    // Create new tags
    const updatedTags = await Promise.all(
      tags.map(async (tag) => {
        const tagType = documentTagTypes.find(
          (type) => Number(type.id) === Number(tag.documentTagTypeId),
        );

        if (!tagType) {
          throw new BadRequestException(
            `Document tag type ${tag.documentTagTypeId} not found`,
          );
        }

        let metaDataValue = tag.metaDataValue;

        if (
          Number(tagType.fieldType?.id) === DOCUMENT_TAG_FIELD_TYPE.IMAGE &&
          metaDataValue !== null &&
          metaDataValue !== undefined &&
          isNaN(Number(metaDataValue))
        ) {
          const fileKey = `documentTags[${tag.documentTagTypeId}]`;
          const file = files?.[fileKey]?.[0];

          if (file) {
            // Only process new file if one is provided
            const document = await this.documentService.uploadInternalFile(
              organization,
              file,
              {
                published: true,
                file: file,
                title: file.originalname,
              },
              DOCUMENT_ACCESS_PERMISSION.PUBLIC,
              null,
              ownerId,
            );

            metaDataValue = String(document.id);
          }
          // If no new file is provided, keep the existing metaDataValue
        }

        // Find existing tag
        const existingTag = existingTags.find(
          (existingTag) =>
            Number(existingTag.documentTagType.id) ===
            Number(tag.documentTagTypeId),
        );

        if (existingTag) {
          // Update existing tag
          return this.documentTagService.update(existingTag.id, {
            metaDataValue:
              this.documentTagService.formatDocumentTagMetaDataValue(
                metaDataValue,
                tagType.fieldType?.id,
              ),
          });
        } else {
          // Create new tag if it doesn't exist
          return this.documentTagService.create({
            ownerId: submissionDocumentId || ownerId,
            documentTagTypeId: tag.documentTagTypeId,
            documentLinkIdTypeId: DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
            userId: this.userContext.getID(),
            metaDataValue:
              this.documentTagService.formatDocumentTagMetaDataValue(
                metaDataValue,
                tagType.fieldType?.id,
              ),
          });
        }
      }),
    );

    // Publish submission to WordPress
    await this.publishSubmissionToWordPress(organization, ownerId);

    return updatedTags;
  }

  async publishSubmissionToWordPress(
    organization: OrganizationDto,
    submissionId: number,
  ): Promise<void> {
    const { wordpressApiKey, wordpressApiUrl } = await this.getConfiguration(
      organization.id,
    );

    const parsedDocument = await this.parseSubmissionForPublishing(
      organization,
      submissionId,
    );

    const documentId =
      await this.documentService.getDocumentIdForSubmission(submissionId);

    const wordpressData: WordPressData = {
      title: parsedDocument?.tags?.ARTICLE_TITLE || parsedDocument?.title,
      content: parsedDocument?.content,
      tags: parsedDocument?.tags,
      documentId: documentId,
      authorId: parsedDocument?.authorId,
      author: parsedDocument?.author,
    };

    try {
      const httpsAgent = new Agent({
        rejectUnauthorized: false, // Only use this in development!
      });

      const response = await firstValueFrom(
        this.httpService.post(
          wordpressApiUrl || this.configService.get('WORDPRESS_API_URL'),
          wordpressData,
          {
            headers: {
              Authorization: `Bearer ${wordpressApiKey || this.configService.get('WORDPRESS_API_KEY')}`,
              'X-SiteBox-Auth-Secret': 'X-Letterly-Secret',
            },
            httpsAgent,
          },
        ),
      );

      // Update the document's published flag after successful WordPress post
      await this.submissionRepository.update(submissionId, {
        published: true,
        publishedAt: new Date(),
      });

      // Find the assignment status where this submission is either the latest submission or latest feedback
      const assignmentStatus = await this.assignmentStatusRepository.findOne({
        where: [
          { latestSubmission: { id: submissionId } },
          { latestFeedback: { id: submissionId } },
        ],
      });

      // Update the assignment status if found
      if (assignmentStatus) {
        await this.assignmentStatusRepository.update(assignmentStatus.id, {
          assignmentOverallStatusType: {
            id: ASSIGNMENT_OVERALL_STATUS_TYPE.PUBLISHED,
          },
        });
      }

      // Update PUBLICATION_URL tag with WordPress post URL if available
      if (response.data?.postUrl && documentId) {
        // Find existing PUBLICATION_URL tag
        const existingPublicationTag = await this.documentTagRepository.findOne(
          {
            where: {
              ownerId: documentId,
              documentTagType: { id: DOCUMENT_TAG_TYPE.PUBLICATION_URL },
              documentLinkIdType: {
                id: DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
              },
            },
          },
        );

        if (existingPublicationTag) {
          // Update existing tag
          await this.documentTagRepository.update(existingPublicationTag.id, {
            metaDataValue: response.data.postUrl,
          });
        } else {
          // Create new tag if it doesn't exist
          await this.documentTagRepository.save({
            ownerId: documentId,
            documentTagTypeId: DOCUMENT_TAG_TYPE.PUBLICATION_URL,
            documentLinkIdTypeId: DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
            userId: 999999999,
            metaDataValue: response.data.postUrl,
          });
        }
      }

      return response.data;
    } catch (error) {
      if (error.response) {
        throw new BadRequestException(
          `WordPress API error: ${error.response.data?.message || error.response.data}`,
        );
      } else if (error.request) {
        throw new BadRequestException(
          'No response received from WordPress: ' + error.message,
        );
      } else {
        throw new BadRequestException(
          'Failed to make WordPress request: ' + error.message,
        );
      }
    }
  }

  async publishDocumentOld(
    organization: OrganizationDto,
    documentId: number,
  ): Promise<void> {
    const { wordpressApiKey, wordpressApiUrl } = await this.getConfiguration(
      organization.id,
    );

    const parsedDocument = await this.parseDocumentForPublishing(
      organization,
      documentId,
    );

    const wordpressData: WordPressData = {
      title: parsedDocument?.tags?.ARTICLE_TITLE || parsedDocument?.title,
      content: parsedDocument?.content,
      tags: parsedDocument?.tags,
      documentId: documentId,
    };

    try {
      const httpsAgent = new Agent({
        rejectUnauthorized: false, // Only use this in development!
      });

      const response = await firstValueFrom(
        this.httpService.post(
          wordpressApiUrl || this.configService.get('WORDPRESS_API_URL'),
          wordpressData,
          {
            headers: {
              Authorization: `Bearer ${wordpressApiKey || this.configService.get('WORDPRESS_API_KEY')}`,
              'X-SiteBox-Auth-Secret': 'X-Letterly-Secret',
            },
            httpsAgent,
          },
        ),
      );

      // Update the document's published flag after successful WordPress post
      await this.documentRepository.update(documentId, { published: true });

      // Update PUBLICATION_URL tag with WordPress post URL if available
      if (response.data?.postUrl) {
        await this.documentTagService.create({
          ownerId: documentId,
          documentTagTypeId: DOCUMENT_TAG_TYPE.PUBLICATION_URL,
          documentLinkIdTypeId: DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
          userId: 999999999,
          metaDataValue: response.data.postUrl,
        });
      }

      return response.data;
    } catch (error) {
      if (error.response) {
        // Instead of returning error data, throw a BadRequestException
        throw new BadRequestException(
          `WordPress API error: ${error.response.data?.message || error.response.data}`,
        );
      } else if (error.request) {
        throw new BadRequestException(
          'No response received from WordPress: ' + error.message,
        );
      } else {
        throw new BadRequestException(
          'Failed to make WordPress request: ' + error.message,
        );
      }
    }
  }

  async parseSubmissionForPublishing(
    organization: OrganizationDto,
    submissionId: number,
  ): Promise<ParsedDocument> {
    // Get submission from repository
    const submission = await this.submissionRepository.findOne({
      where: { id: submissionId },
      relations: ['student'],
    });

    if (!submission) {
      throw new NotFoundException('Submission not found');
    }

    // Get document tags
    const documentTags = await this.documentTagService.findAllByOwner(
      organization,
      submissionId,
      DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
    );

    // Transform tags into key-value pairs
    const tags: { [key: string]: string | DocumentDto } = {};
    let assignmentData: any = null;

    for (const tag of documentTags) {
      if (tag?.documentTagType?.code) {
        tags[tag.documentTagType.code] = tag.metaDataValue;

        if (tag.documentTagType.code === 'IMAGE') {
          // If the tag is already a URL, use it
          if (
            typeof tag.metaDataValue === 'string' &&
            tag.metaDataValue.startsWith('https')
          ) {
            tags['IMAGE'] = tag.metaDataValue;
          } else {
            const documentUrl = await this.documentService.getDocumentPublicUrl(
              Number(tag.metaDataValue),
            );

            tags['IMAGE'] = documentUrl;
          }
        }

        // If we find an ASSIGNMENT_ID tag, fetch the assignment data
        if (tag.documentTagType.code === 'ASSIGNMENT_ID') {
          try {
            assignmentData = await this.assignmentRepository.findOne({
              where: { id: Number(tag.metaDataValue) },
            });

            // Add assignment data to tags
            if (assignmentData) {
              tags['ASSIGNMENT_TITLE'] = assignmentData.assignmentName;
              tags['ASSIGNMENT_DESCRIPTION'] =
                assignmentData.assignmentDescription;
            }
          } catch (error) {
            console.warn(
              `Failed to fetch assignment data for ID ${tag.metaDataValue}:`,
              error,
            );
          }
        }
      }
    }

    // Parse the autosave content from JSON string to array
    let autosaveContent: any[];
    try {
      autosaveContent =
        typeof submission.autosaveContent === 'string'
          ? JSON.parse(submission.autosaveContent)
          : submission.autosaveContent;

      if (!Array.isArray(autosaveContent)) {
        throw new Error('Autosave content is not an array');
      }
    } catch (error) {
      throw new BadRequestException(
        'Invalid autosave content format: ' + error.message,
      );
    }

    const parsedContent = this.parseAutosaveContent(autosaveContent);

    // Add tags to parsed content
    return {
      ...parsedContent,
      author: submission?.student?.fullUserName,
      authorId: submission?.student?.id,
      tags,
    };
  }

  async parseDocumentForPublishing(
    organization: OrganizationDto,
    documentId: number,
  ): Promise<ParsedDocument> {
    // Get document from repository
    const document = await this.documentRepository.findOne({
      where: { id: documentId },
    });

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    // Get document tags
    const documentTags = await this.documentTagService.findAllByOwner(
      organization,
      documentId,
      DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
    );

    // Transform tags into key-value pairs
    const tags: { [key: string]: string | DocumentDto } = {};
    let assignmentData: any = null;

    for (const tag of documentTags) {
      if (tag?.documentTagType?.code) {
        tags[tag.documentTagType.code] = tag.metaDataValue;

        // If we find an ASSIGNMENT_ID tag, fetch the assignment data
        if (tag.documentTagType.code === 'ASSIGNMENT_ID') {
          try {
            assignmentData = await this.assignmentRepository.findOne({
              where: { id: Number(tag.metaDataValue) },
            });

            // Add assignment data to tags
            if (assignmentData) {
              tags['ASSIGNMENT_TITLE'] = assignmentData.assignmentName;
              tags['ASSIGNMENT_DESCRIPTION'] =
                assignmentData.assignmentDescription;
            }
          } catch (error) {
            console.warn(
              `Failed to fetch assignment data for ID ${tag.metaDataValue}:`,
              error,
            );
          }
        }
      }
    }

    // Get file from S3
    const fileBuffer = await this.s3Service.getFile(document.documentPath);

    // Parse DOCX file
    const parsedContent = await this.parseDocxContent(fileBuffer);

    // Add tags to parsed content
    return {
      ...parsedContent,
      tags,
    };
  }

  private parseAutosaveContent(content: any[]): ParsedDocument {
    const result: ParsedDocument = {
      content: [],
    };

    // Process each block
    for (const block of content) {
      let textContent = '';

      // Combine text from children
      for (const child of block.children) {
        if (child.type === 'comment') {
          // For comments, concatenate text from their children
          child.children?.forEach((commentChild: any) => {
            if (commentChild.text) {
              textContent += commentChild.text;
            }
          });
        } else {
          let formattedText = child.text;

          // Apply text formatting
          if (child.bold) {
            formattedText = `<strong>${formattedText}</strong>`;
          }
          if (child.italic) {
            formattedText = `<em>${formattedText}</em>`;
          }
          if (child.underline) {
            formattedText = `<u>${formattedText}</u>`;
          }
          if (child.color) {
            formattedText = `<span style="color: ${child.color}">${formattedText}</span>`;
          }

          textContent += formattedText;
        }
      }

      // Only add non-empty content
      if (textContent.trim()) {
        // Handle different block types
        switch (block.type) {
          case 'heading-one':
            result.content.push({
              type: 'heading',
              value: textContent,
              level: 1,
            });
            break;
          case 'heading-two':
            result.content.push({
              type: 'heading',
              value: textContent,
              level: 2,
            });
            break;
          case 'heading-three':
            result.content.push({
              type: 'heading',
              value: textContent,
              level: 3,
            });
            break;
          default:
            result.content.push({
              type: 'paragraph',
              value: textContent,
            });
        }
      }
    }

    return result;
  }

  private async parseDocxContent(buffer: Buffer): Promise<ParsedDocument> {
    try {
      const result: ParsedDocument = {
        content: [],
      };

      // Convert DOCX to HTML with custom options to preserve styling
      const { value: html } = await mammoth.convertToHtml({
        buffer,
      });

      // Parse HTML into DOM
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      // Process elements
      const elements = Array.from(doc.body.children) as HTMLElement[];

      // Try to extract metadata from the first few elements
      for (let i = 0; i < Math.min(3, elements.length); i++) {
        const element = elements[i];

        const text = element.textContent?.trim() || '';

        if (!result.title && element.tagName.toLowerCase().startsWith('h')) {
          // Only use h1 or h2 as title
          const headingLevel = parseInt(element.tagName.charAt(1));
          if (headingLevel <= 2) {
            result.title = text;
            elements.splice(i, 1);
            i--;
            continue;
          }
        }
        // Extract author - expect format "Author: Name"
        if (!result.author && text.startsWith('Author:')) {
          result.author = text.replace(/^Author:\s+/, '').trim();
          elements.splice(i, 1);
          i--;
          continue;
        }

        // Extract date - expect format "Date: YYYY-MM-DD"
        if (!result.date && text.startsWith('Date:')) {
          result.date = text.replace(/^Date:\s+/, '').trim();
          elements.splice(i, 1);
          i--;
          continue;
        }
      }

      // Process remaining elements for content
      for (const element of elements) {
        switch (element.tagName.toLowerCase()) {
          case 'h1':
          case 'h2':
          case 'h3':
          case 'h4':
          case 'h5':
          case 'h6':
            result.content.push({
              type: 'heading',
              value: element.textContent || '',
              level: parseInt(element.tagName.charAt(1)),
            });
            break;
          case 'blockquote':
            result.content.push({
              type: 'blockquote',
              value: element.textContent || '',
            });
            break;
          case 'img':
            const imgElement = element as HTMLImageElement;
            result.content.push({
              type: 'image',
              value: imgElement.alt || '',
              imageUrl: imgElement.src || '',
            });
            break;
          case 'p':
            // First, handle any existing HTML links
            let cleanHtml = element.innerHTML.replace(
              /href="[^"]*word:\/\/[^"]*"/g,
              '',
            ); // Remove Word-specific links

            // Handle raw URLs - make sure they're properly escaped
            cleanHtml = cleanHtml.replace(
              /(?<!["'])(https?:\/\/[^\s<>"']+)(?!["'])/g,
              (match) => {
                const escapedUrl = match
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;')
                  .replace(/"/g, '&quot;')
                  .replace(/'/g, '&#039;');
                return `<a href="${escapedUrl}" target="_blank" rel="noopener noreferrer">${escapedUrl}</a>`;
              },
            );

            result.content.push({
              type: 'paragraph',
              value: cleanHtml,
            });
            break;
        }
      }

      return result;
    } catch (error) {
      throw new BadRequestException(
        'Failed to parse DOCX document: ' + error.message,
      );
    }
  }

  async getConfiguration(organizationId: number) {
    let wordpressApiEnabled = this.configService.get<string>(
      'WORDPRESS_API_ENABLED',
    );
    let wordpressApiKey = this.configService.get<string>('WORDPRESS_API_KEY');
    let wordpressApiUrl = this.configService.get<string>('WORDPRESS_API_URL');
    let wordpressInApiKey = this.configService.get<string>(
      'WORDPRESS_IN_API_KEY',
    );

    const getSettings = await this.dataSource.query(
      `SELECT "id", "wordpressApiEnabled", "wordpressApiKey", "wordpressApiUrl", "wordpressInApiKey" FROM "${DB_TABLES.ORGANIZATION}" WHERE "id" = '${Number(organizationId)}' LIMIT 1;`,
    );

    if (getSettings && getSettings.length > 0) {
      wordpressApiEnabled = getSettings[0].wordpressApiEnabled;
      wordpressApiKey = decrypt(getSettings[0].wordpressApiKey);
      wordpressApiUrl = getSettings[0].wordpressApiUrl;
      wordpressInApiKey = decrypt(getSettings[0].wordpressInApiKey);
    }

    return {
      wordpressApiEnabled,
      wordpressApiKey,
      wordpressApiUrl,
      wordpressInApiKey,
    };
  }
}
