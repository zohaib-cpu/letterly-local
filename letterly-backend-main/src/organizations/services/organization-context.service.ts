import { Injectable, Scope } from '@nestjs/common';
import { OrganizationDto } from '../dto/organization/organization.dto';

@Injectable({ scope: Scope.REQUEST })
export class OrganizationContext {
  private organization: OrganizationDto;

  async setOrganization(organization: OrganizationDto) {
    this.organization = organization;

    return this.getOrganization();
  }

  getOrganization(): OrganizationDto {
    return this.organization || null;
  }

  getCode(): OrganizationDto['organizationShortName'] {
    return this.organization?.organizationShortName || null;
  }

  getID(): OrganizationDto['id'] {
    return this.organization?.id || null;
  }
}
