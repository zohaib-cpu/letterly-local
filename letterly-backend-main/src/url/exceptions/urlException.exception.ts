import { HttpStatus } from '@nestjs/common';

import { HttpException } from '@nestjs/common';

export class UrlException extends HttpException {
  constructor(message: string) {
    super(message, HttpStatus.NOT_FOUND);
  }
}
