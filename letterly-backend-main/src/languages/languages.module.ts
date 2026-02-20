import { Module } from '@nestjs/common';
import { Language } from './entities/language.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LanguageService } from './services/language.service';
import { LanguageContext } from './services/language-context.service';
import { LanguageController } from './controllers/language.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Language])],
  controllers: [LanguageController],
  providers: [LanguageService, LanguageContext],
  exports: [LanguageService, LanguageContext],
})
export class LanguagesModule {}
