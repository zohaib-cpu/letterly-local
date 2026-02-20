import { Controller, Delete, Get, Patch, Post, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Response } from 'express';

@ApiTags('Main')
@Controller('/')
export class MainController {
  constructor() {}

  @Get()
  get(@Res() res: Response) {
    return res.redirect('https://google.pl/search?q=get-request');
  }

  @Post()
  @Get()
  post(@Res() res: Response) {
    return res.redirect('https://google.pl/search?q=post-request');
  }

  @Patch()
  @Get()
  patch(@Res() res: Response) {
    return res.redirect('https://google.pl/search?q=patch-request');
  }

  @Delete()
  @Get()
  delete(@Res() res: Response) {
    return res.redirect('https://google.pl/search?q=delete-request');
  }
}
