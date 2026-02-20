import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Organization } from '../entities/organization.entity';

@Injectable()
export class RobotsService {
  constructor(
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
  ) {}

  async findOne(host: string = process.env.FRONTEND_URL): Promise<string> {
    const url = new URL(
      host.startsWith('http://') || host.startsWith('https://')
        ? host.toLowerCase().trim()
        : `https://${host.toLowerCase().trim()}`,
    );

    let organization = await this.organizationRepository.findOne({
      select: ['id', 'robotsTxt'],
      where: [
        { frontendUrl: ILike(url.hostname) },
        { frontendUrl: ILike(`http://${url.hostname}`) },
        { frontendUrl: ILike(`http://${url.hostname}/`) },
        { frontendUrl: ILike(`https://${url.hostname}`) },
        { frontendUrl: ILike(`https://${url.hostname}/`) },
      ],
      order: {
        id: 'ASC',
      },
    });

    if (!organization) {
      organization = await this.organizationRepository.findOne({
        select: ['id', 'robotsTxt'],
        where: {
          frontendUrl: process.env.FRONTEND_URL,
        },
        order: {
          id: 'ASC',
        },
      });
    }

    if (!organization) {
      throw new NotFoundException(`Robots.txt for provided host not found`);
    }

    return organization.robotsTxt;
  }
}
