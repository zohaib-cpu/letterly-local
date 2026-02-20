import { Mux } from '@mux/mux-node';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CacheManagerService } from '../cache/cache.service';

@Injectable()
export class MuxService {
  public mux: Mux;
  private readonly logger = new Logger('MuxService');

  constructor(
    private readonly configService: ConfigService,
    private readonly cacheManager: CacheManagerService,
  ) {}

  onModuleInit() {
    this.mux = new Mux({
      tokenId: this.configService.get('MUX_TOKEN_ID'),
      tokenSecret: this.configService.get('MUX_TOKEN_SECRET'),
    });

    this.logger.log('Mux initialized');
  }

  async createKey(): Promise<Mux.System.SigningKey> {
    return await this.mux.system.signingKeys.create();
  }

  async removeKey(id: string): Promise<void> {
    return await this.mux.system.signingKeys.delete(id);
  }

  async getAsset(id: string): Promise<Mux.Video.Asset> {
    return await this.mux.video.assets.retrieve(id);
  }

  async uploadAsset(
    file?: Express.Multer.File,
    passthrough?: string,
  ): Promise<Mux.Video.Upload> {
    return await this.mux.video.uploads
      .create({
        cors_origin: '*',
        new_asset_settings: {
          passthrough,
          playback_policy: ['signed'],
          encoding_tier: 'baseline',
          test: false,
        },
      })
      .then(async (upload) => {
        await new Promise((resolve) => setTimeout(resolve, 200));

        await fetch(upload.url, {
          method: 'PUT',
          body: new Uint8Array(file.buffer),
        });

        await new Promise((resolve) => setTimeout(resolve, 700));

        return await this.mux.video.uploads.retrieve(upload.id);
      });
  }

  async uploadAssetFromUrl(
    url: string,
    passthrough?: string,
    isPublic?: boolean,
  ): Promise<Mux.Video.Asset> {
    return await this.mux.video.assets.create({
      passthrough,
      playback_policy: isPublic ? ['public'] : ['signed'],
      encoding_tier: 'baseline',
      test: false,
      input: [{ url }],
    });
  }

  async removeAsset(id: string): Promise<void> {
    if (id) {
      return await this.mux.video.assets.delete(id);
    }
  }

  async getSigningKey(
    keyId: string,
    keySecret: string,
    playbackId: string,
  ): Promise<{
    playback: string;
    thumbnail: string;
  }> {
    const cacheKey = `mux-token-${keyId}`;
    const baseOptions = {
      keyId,
      keySecret,
      expiration: '1d',
    };

    let data = await this.cacheManager.get<any>(cacheKey);

    if (!data) {
      data = {
        playback: await this.mux.jwt.signPlaybackId(playbackId, {
          ...baseOptions,
          type: 'video',
        }),
        thumbnail: await this.mux.jwt.signPlaybackId(playbackId, {
          ...baseOptions,
          type: 'thumbnail',
        }),
      };
    }

    return data;
  }
}
