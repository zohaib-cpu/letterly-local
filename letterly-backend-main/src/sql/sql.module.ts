import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SqlController } from './sql.controller';
import { SqlGuard } from './sql.guard';
import { SqlService } from './sql.service';

@Module({
  imports: [TypeOrmModule],
  controllers: [SqlController],
  providers: [SqlService, SqlGuard],
  exports: [SqlService],
})
export class SqlModule {}
