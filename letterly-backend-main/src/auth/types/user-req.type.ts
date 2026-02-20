/**
 * Represents the user request object containing authentication and identification information.
 */
export type UserReq = {
  /** The unique identifier of the user in the application's database. */
  id: number;

  /** The subject identifier from the JWT token. */
  sub: string;

  /** The unique identifier of the user in AWS Cognito. */
  cognitoId: string;

  /** The full name of the user. */
  fullUserName: string;

  /** The username of the user in AWS Cognito. */
  cognitoUsername: string;

  /** The email address of the user. */
  email: string;

  /** The phone number of the user. */
  phone: string;

  /** The JWT access token for the current session. */
  accessToken: string;

  /** Specific user type */
  userType: number;

  /**
   * The organization identifier associated with the user.
   * Can be undefined if the user is not associated with any organization.
   */
  organization: string | undefined;

  /**
   * The SSO flag.
   */
  sso: boolean;

  /**
   * The password expired flag.
   */
  isPasswordExpired: boolean;

  /**
   * The student id (only for parent user type)
   */
  studentId?: number | undefined;
};
