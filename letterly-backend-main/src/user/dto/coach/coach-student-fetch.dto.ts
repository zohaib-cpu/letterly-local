import { Expose } from 'class-transformer';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';

@Expose()
export class CoachStudentFetchDto extends PageFetchWithSearchDto {}
