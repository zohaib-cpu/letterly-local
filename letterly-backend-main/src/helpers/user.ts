import { UserReq } from '../auth/types/user-req.type';
import { USER_TYPE } from '../user/constants/user-type.constant';

export const getStaticUserId = (
  user: UserReq,
  forceParentId: boolean = false,
): number | undefined => {
  if (forceParentId) {
    return user.id;
  }

  if (
    (Number(user.userType) === Number(USER_TYPE.PARENT) ||
      Number(user.userType) === Number(USER_TYPE.GUARDIAN) ||
      Number(user.userType) === Number(USER_TYPE.ADMINISTRATOR) ||
      Number(user.userType) === Number(USER_TYPE.SUPER_ADMINISTRATOR) ||
      Number(user.userType) === Number(USER_TYPE.LETTERLY_ADMINISTRATOR)) &&
    user.studentId
  ) {
    return user.studentId;
  }

  return user.id;
};

export const getStaticUserTypeId = (user: UserReq): number | undefined => {
  if (
    (Number(user.userType) === Number(USER_TYPE.PARENT) ||
      Number(user.userType) === Number(USER_TYPE.GUARDIAN) ||
      Number(user.userType) === Number(USER_TYPE.ADMINISTRATOR) ||
      Number(user.userType) === Number(USER_TYPE.SUPER_ADMINISTRATOR) ||
      Number(user.userType) === Number(USER_TYPE.LETTERLY_ADMINISTRATOR)) &&
    user.studentId
  ) {
    return USER_TYPE.STUDENT;
  }

  return user.userType;
};
