import { UserType } from './user-type.decorator';
import { COACH_AND_ADMINS } from '../../user/constants/shared-role-groups';

export const CoachAndAdmins = () => UserType(COACH_AND_ADMINS);
