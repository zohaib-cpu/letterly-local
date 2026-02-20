import { USER_TYPE } from './user-type.constant';

// Used for endpoints where both coaches and admins need access to coach-style views
export const COACH_AND_ADMINS = [
  USER_TYPE.COACH,
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
];
