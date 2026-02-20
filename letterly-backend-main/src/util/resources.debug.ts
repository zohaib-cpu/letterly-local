import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
} from '@nestjs/common';
import { cpuUsage } from 'process';

@Injectable()
export class MemoryLoggerService implements OnModuleInit, OnModuleDestroy {
  private logger = new Logger('MemoryLoggerService');
  private memoryInterval: NodeJS.Timeout;
  private lastCpuUsage = cpuUsage();

  onModuleInit() {
    this.memoryInterval = setInterval(() => {
      const memoryUsage = process.memoryUsage();
      const currentCpuUsage = cpuUsage(this.lastCpuUsage);
      this.lastCpuUsage = cpuUsage();

      const totalCpuMs = currentCpuUsage.user + currentCpuUsage.system;
      const cpuPercent = ((totalCpuMs / 3000) * 100).toFixed(1);

      this.logger.log(
        `Memory Usage: RSS: ${(memoryUsage.rss / 1024 / 1024).toFixed(2)} MB, Heap Total: ${(memoryUsage.heapTotal / 1024 / 1024).toFixed(2)} MB, Heap Used: ${(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)} MB, External: ${(memoryUsage.external / 1024 / 1024).toFixed(2)} MB, CPU Usage: ${cpuPercent}%`,
      );
    }, 7000);
  }

  onModuleDestroy() {
    clearInterval(this.memoryInterval);
  }
}
