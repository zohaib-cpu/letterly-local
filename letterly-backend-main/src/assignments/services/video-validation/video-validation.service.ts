import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { Assignment } from '../../entities/assignment.entity';
import { ASSIGNMENT_TYPE } from '../../constants/assignment-type.constant';

@Injectable()
export class VideoValidationService {
  private readonly logger = new Logger(VideoValidationService.name);

  // Maximum file size for 10-minute video (100MB)
  private readonly MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB in bytes

  // Maximum duration for video assignments (10 minutes)
  private readonly MAX_DURATION = 600; // 10 minutes in seconds

  // Minimum duration for video assignments (5 seconds)
  private readonly MIN_DURATION = 5; // 5 seconds

  /**
   * Validates video duration against assignment requirements
   */
  validateVideoDuration(
    videoDuration: number,
    assignment: Assignment,
  ): { isValid: boolean; message?: string } {
    // Only validate for RECORDING assignments
    if (assignment.assignmentType?.id !== ASSIGNMENT_TYPE.RECORDING) {
      return { isValid: true };
    }

    const minDuration = assignment.essayWordLimitMin || this.MIN_DURATION;
    const maxDuration = assignment.essayWordLimitMax || this.MAX_DURATION;

    if (videoDuration < minDuration) {
      return {
        isValid: false,
        message: `Video duration (${this.formatDuration(videoDuration)}) is too short. Minimum required: ${this.formatDuration(minDuration)}`,
      };
    }

    if (videoDuration > maxDuration) {
      return {
        isValid: false,
        message: `Video duration (${this.formatDuration(videoDuration)}) is too long. Maximum allowed: ${this.formatDuration(maxDuration)}`,
      };
    }

    return { isValid: true };
  }

  /**
   * Validates video file size
   */
  validateFileSize(fileSize: number): { isValid: boolean; message?: string } {
    if (fileSize > this.MAX_FILE_SIZE) {
      return {
        isValid: false,
        message: `File size (${this.formatFileSize(fileSize)}) exceeds maximum allowed size of ${this.formatFileSize(this.MAX_FILE_SIZE)}`,
      };
    }

    return { isValid: true };
  }

  /**
   * Validates video metadata (format, dimensions, etc.)
   */
  validateVideoMetadata(metadata: Record<string, any>): {
    isValid: boolean;
    message?: string;
  } {
    const supportedFormats = ['mp4', 'webm', 'mov', 'avi'];
    const format = metadata?.format?.toLowerCase();

    if (format && !supportedFormats.includes(format)) {
      return {
        isValid: false,
        message: `Unsupported video format: ${metadata?.format}. Supported formats: ${supportedFormats.join(', ')}`,
      };
    }

    // Check for reasonable dimensions
    const width = metadata?.width;
    const height = metadata?.height;

    if (width && height) {
      if (width < 320 || height < 240) {
        return {
          isValid: false,
          message: 'Video resolution is too low. Minimum supported: 320x240',
        };
      }

      if (width > 3840 || height > 2160) {
        return {
          isValid: false,
          message:
            'Video resolution is too high. Maximum supported: 3840x2160 (4K)',
        };
      }
    }

    return { isValid: true };
  }

  /**
   * Comprehensive video validation
   */
  validateVideo(
    videoDuration: number,
    fileSize: number,
    metadata: Record<string, any>,
    assignment: Assignment,
  ): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Validate duration
    const durationValidation = this.validateVideoDuration(
      videoDuration,
      assignment,
    );
    if (!durationValidation.isValid) {
      errors.push(durationValidation.message);
    }

    // Validate file size
    const fileSizeValidation = this.validateFileSize(fileSize);
    if (!fileSizeValidation.isValid) {
      errors.push(fileSizeValidation.message);
    }

    // Validate metadata
    const metadataValidation = this.validateVideoMetadata(metadata);
    if (!metadataValidation.isValid) {
      errors.push(metadataValidation.message);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Throws BadRequestException if video validation fails
   */
  validateVideoOrThrow(
    videoDuration: number,
    fileSize: number,
    metadata: Record<string, any>,
    assignment: Assignment,
  ): void {
    const validation = this.validateVideo(
      videoDuration,
      fileSize,
      metadata,
      assignment,
    );

    if (!validation.isValid) {
      throw new BadRequestException({
        message: 'Video validation failed',
        errors: validation.errors,
      });
    }
  }

  private formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  private formatFileSize(bytes: number): string {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }
}
