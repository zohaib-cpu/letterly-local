// Needs to be defined manually rn, no specific types in API - export type UserType = object
export enum API_USER_TYPE {
  ADMIN = 0, // This is local Admin for organization
  STUDENT = 1,
  COACH = 2,
  MASTER_COACH = 3,
  PARENT = 4,
  GUARDIAN = 5,
  TEACHER = 6,
  LETTERLY_ADMINISTRATOR = 7, // This is app super administrator (has access to all organizations)
  SUPER_ADMIN = 8 // This is local super administrator for organization
}

export type USER_TYPE = keyof typeof API_USER_TYPE
