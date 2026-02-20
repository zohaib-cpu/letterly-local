import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { Expose } from 'class-transformer';

@Expose()
export class GetUserBillingDto extends PageOptionsDto {}
