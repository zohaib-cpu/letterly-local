import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ViralLoopsStaticController } from './controllers/viral-loops-static.controller';
import { ViralLoops } from './entities/viral-loops.entity';
import { ViralLoopsMockService } from './services/viral-loops-mock.service';
import { ViralLoopsService } from './services/viral-loops.service';

// Determine which service to use based on environment variable
const token = process.env.VIRAL_LOOPS_API_TOKEN?.toLowerCase();
const ServiceClass =
  token === 'test' || token === 'dev' || token === 'disabled'
    ? ViralLoopsMockService
    : ViralLoopsService;

@Module({
  imports: [TypeOrmModule.forFeature([ViralLoops]), ConfigModule],
  controllers: [ViralLoopsStaticController],
  providers: [
    {
      provide: ViralLoopsService,
      useClass: ServiceClass,
    },
  ],
  exports: [ViralLoopsService],
})
export class ViralLoopsModule {}
