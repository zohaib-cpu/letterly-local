import { Injectable, Inject, Logger } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

export interface CacheStats {
  isEnabled: boolean;
  hits: number;
  misses: number;
  keys: number;
}

@Injectable()
export class CacheManagerService {
  private readonly logger = new Logger(CacheManagerService.name);

  private stats: CacheStats = {
    isEnabled: false,
    hits: 0,
    misses: 0,
    keys: 0,
  };

  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {
    this.logger.debug('CacheManagerService constructor');
    this.logger.debug(this.stats);
  }

  async getStats(): Promise<CacheStats> {
    return this.stats;
  }

  async setEnabled(enabled: boolean): Promise<void> {
    this.stats.isEnabled = enabled;
    this.logger.log(`Cache ${enabled ? 'enabled' : 'disabled'}`);
  }

  async get<T>(key: string, overrideEnabled?: boolean): Promise<T | undefined> {
    const isEnabled =
      overrideEnabled !== undefined ? overrideEnabled : this.stats.isEnabled;
    if (!isEnabled) {
      return undefined;
    }

    try {
      const value = await this.cacheManager.get<T>(key);

      if (value) {
        this.stats.hits++;
      } else {
        this.stats.misses++;
      }

      return value;
    } catch (error) {
      this.logger.error(`Error getting cache key ${key}: ${error.message}`);
      return undefined;
    }
  }

  async set(
    key: string,
    value: any,
    ttl?: number,
    overrideEnabled?: boolean,
  ): Promise<void> {
    const isEnabled =
      overrideEnabled !== undefined ? overrideEnabled : this.stats.isEnabled;
    if (!isEnabled) {
      return;
    }

    try {
      await this.cacheManager.set(key, value, ttl);
      this.stats.keys++;
    } catch (error) {
      this.logger.error(`Error setting cache key ${key}: ${error.message}`);
    }
  }

  async del(key: string, overrideEnabled?: boolean): Promise<void> {
    const isEnabled =
      overrideEnabled !== undefined ? overrideEnabled : this.stats.isEnabled;
    if (!isEnabled) {
      return;
    }

    try {
      await this.cacheManager.del(key);
      this.stats.keys = Math.max(0, this.stats.keys - 1);
    } catch (error) {
      this.logger.error(`Error deleting cache key ${key}: ${error.message}`);
    }
  }

  /**
   * Reset cache statistics
   */
  async resetStats(): Promise<void> {
    this.stats = {
      isEnabled: true,
      hits: 0,
      misses: 0,
      keys: 0,
    };
  }

  isEnabled(): boolean {
    return this.stats.isEnabled;
  }
}
