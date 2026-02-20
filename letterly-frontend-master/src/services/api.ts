import { LetterlyApiClient } from 'services/LetterlyApiClient'
import { PageDto, ClassDto } from 'services/LetterlyApi'

export const letterlyApi = new LetterlyApiClient()

const organization = letterlyApi.organization
const letterlyAdministrator = letterlyApi.letterlyAdministrator
const staticApi = letterlyApi.static
const users = letterlyApi.users
const notifications = letterlyApi.notifications

export const api = {
  // -------------- ORGANIZATION -------------- //

  // configurations
  getOrganizationConfiguration: organization.configurationGlobalControllerFindOne,

  // auth
  createAccessCode: organization.authControllerLoginCode,
  createSocialLogin: staticApi.socialLoginControllerCreateSocialLogin,
  updateSocialLogin: staticApi.socialLoginControllerUpdateSocialLogin,

  // onboarding
  createOnboardingAdmin: organization.onboardingControllerCreateAdministrator,
  createOnboardingCoach: organization.onboardingControllerCreateCoach,
  createOnboardingParent: organization.onboardingControllerCreateParent,
  createOnboardingStudent: organization.onboardingControllerCreateStudent,
  getOnboardingQuestions: organization.onboardingControllerListQuestions,
  resendOnboardingEmailConfirmationCode:
    organization.onboardingControllerResendConfirmationCodeEmail,
  resendOnboardingPhoneConfirmationCode:
    organization.onboardingControllerResendConfirmationCodePhone,
  getPasswordPolicy: staticApi.passwordPolicyControllerFindAll,

  // payments
  createProcessPayment: organization.userPaymentControllerProcessUserPayment,
  getShoppingCart: organization.userCourseControllerListUserCourses,
  createShoppingCartItem: organization.userCourseControllerCreateUserCourse,
  createShoppingCartItemV2: organization.userCourseControllerCreateUserCourseV2,
  removeShoppingCartItem: organization.userCourseControllerRemoveUserCourse,
  getCourses: organization.coursesControllerFindAll,
  applyPromoCode: organization.promoCodesControllerApplyPromoCode,
  removePromoCode: organization.promoCodesControllerDeletePromoCode,
  getPayments: organization.paymentsControllerFindAll,
  getMySubscriptions: async (organization: string, params?: any) => {
    const response = await fetch(`/api/${organization}/payments/subscriptions/my-subscriptions`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        ...(params?.headers || {})
      },
      signal: params?.signal
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to fetch subscriptions')
    }
    return response.json()
  },
  getSubscriptionPlans: async (organization: string, params?: any) => {
    const response = await fetch(`/api/${organization}/payments/subscriptions/plans`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        ...(params?.headers || {})
      },
      signal: params?.signal
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to fetch subscription plans')
    }
    return response.json()
  },
  createSubscriptionCheckout: async (organization: string, body: any, params?: any) => {
    const response = await fetch(`/api/${organization}/payments/subscriptions/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        ...(params?.headers || {})
      },
      body: JSON.stringify(body),
      signal: params?.signal
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to create checkout session')
    }
    return response.json()
  },
  cancelSubscription: async (
    organization: string,
    subscriptionId: number,
    body: any,
    params?: any
  ) => {
    const response = await fetch(`/api/${organization}/payments/subscriptions/${subscriptionId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        ...(params?.headers || {})
      },
      body: JSON.stringify(body),
      signal: params?.signal
    })
    if (!response.ok) {
      let errorData
      try {
        errorData = await response.json()
      } catch {
        errorData = { message: `HTTP ${response.status}: ${response.statusText}` }
      }
      const error = new Error(
        errorData.message || errorData.error || 'Failed to cancel subscription'
      )
      ;(error as any).response = { data: errorData, status: response.status }
      throw error
    }
    return response.json()
  },

  // user courses
  getAvailableUserCourses: organization.userCourseControllerListAvailableCourses,

  // invite friends
  postInviteFriends: organization.emailControllerSendInviteEmails,

  // user
  getUserProfileCoach: organization.userControllerFindCoach,
  getUserEffectiveCoaches: organization.userControllerFindAllEffectiveCoaches,
  confirmResetPassword: organization.userControllerConfirmResetPassword,
  resetPassword: organization.userControllerResetPassword,
  setUserAvatar: organization.userControllerSetUserAvatar,
  getUserGuardians: organization.userControllerGetUserGuardians,
  updateUserGuardian: organization.userControllerUpdateUserGuardian,
  getUserBilling: organization.userControllerGetUserBilling,
  getConfirmUserRelation: organization.userControllerConfirmUserRelation,

  // classes
  getClasses: organization.classControllerFindAll,
  getClass: organization.classControllerFindOne,
  getClassStudents: organization.classControllerGetStudentsForClass,
  getStudentClassesMenu: organization.classControllerFindAllForStudentMenu,
  getStudentClasses: organization.classControllerFindAllForStudent,
  getStudentSubscriptionClasses: (organization: string, query?: any, params?: any) =>
    letterlyApi.request<PageDto & { data?: ClassDto[] }, any>({
      path: `/${organization}/classes/student/subscription`,
      method: 'GET',
      query: query,
      secure: true,
      ...params
    }),
  getSubscriptionStatus: (organization: string, params?: any) =>
    letterlyApi.request<{ hasSubscription: boolean }, any>({
      path: `/${organization}/classes/student/subscription/status`,
      method: 'GET',
      secure: true,
      ...params
    }),
  getCoachClasses: organization.classControllerFindAllForCoach,
  createNewClass: organization.classControllerCreate,
  updateClass: organization.classControllerUpdate,
  removeClass: organization.classControllerRemove,
  getAvailableUserClasses: organization.classControllerFindAvailableForStudent,
  createClassesLinkDocuments: organization.classControllerLinkDocument,
  getClassAssignmentCounts: organization.globalClassesControllerGetAssignmentCountsByType,

  // class topics
  getStudentClassTopics: organization.classTopicControllerFindAllForStudent,
  getCoachClassTopics: organization.classTopicControllerFindAllForCoach,
  getClassTopics: organization.classTopicControllerFindAll,
  createClassTopic: organization.classTopicControllerCreate,
  updateClassTopic: organization.classTopicControllerUpdate,
  removeClassTopic: organization.classTopicControllerRemove,
  createClassTopicLinkDocuments: organization.classTopicControllerLinkDocument,

  // assignments
  getStudentAssignmentsMenu: organization.globalAssignmentControllerFindAllForStudentMenu,
  getStudentAssignments: organization.assignmentControllerFindFilteredForStudent,
  getStudentAssignmentById: organization.globalAssignmentControllerFindByIdForStudent,
  getAdminAssignmentById: organization.globalAssignmentControllerFindByIdForAdmin,
  getCoachAssignments: organization.assignmentControllerFindFilteredForCoach,
  getGlobalStudentAssignments: organization.globalAssignmentControllerFindAllForStudent,
  getGlobalCoachAssignments: organization.globalAssignmentControllerFindAllForCoach,
  getCoachDistinctAssignments: organization.assignmentControllerFindDistinctForCoach,
  assignmentMarkAsComplete: organization.assignmentControllerMarkAsComplete,
  getStudentAssignmentsGroupDaily:
    organization.assignmentControllerFindFilteredForStudentGroupDaily,
  getGlobalStudentAssignmentsGroupDaily:
    organization.globalAssignmentControllerFindFilteredForStudentGroupDaily,
  getGlobalCoachAssignmentsGroupDaily:
    organization.globalAssignmentControllerFindFilteredForCoachGroupDaily,
  assignmentReset: organization.assignmentControllerResetAssignment,
  assignmentUploadFiles: organization.assignmentControllerUploadFiles,
  getAdminAssignments: organization.assignmentControllerFindFilteredForAdmin,
  getGlobalAdminAssignments: organization.globalAssignmentControllerFindAllForAdmin,
  getGlobalAdminCoachViewAssignments:
    organization.globalAssignmentControllerFindAllForAdminCoachView,
  createAssignment: organization.assignmentControllerCreate,
  deleteAssignment: organization.assignmentControllerDelete,
  updateAssignment: organization.assignmentControllerAdminUpdate,
  createAssignmentLinkDocument: organization.assignmentControllerLinkDocument,
  cloneAdminAssignment: organization.assignmentControllerClone,

  // knowledge points classifications
  getKnowledgePointClassifications: organization.knowledgePointClassificationControllerFindAll,
  createKnowledgePointClassification: organization.knowledgePointClassificationControllerCreate,
  deleteKnowledgePointClassification: organization.knowledgePointClassificationControllerRemove,
  updateKnowledgePointClassification: organization.knowledgePointClassificationControllerUpdate,

  // knowledge points
  getKnowledgePointsGlobal: organization.globalAssignmentControllerGetKnowledgePoints,
  getKnowledgePoints: organization.knowledgePointControllerFindAll,
  createKnowledgePoint: organization.knowledgePointControllerCreate,
  updateKnowledgePoint: organization.knowledgePointControllerUpdate,
  deleteKnowledgePoint: organization.knowledgePointControllerRemove,

  // knowledge points owners
  getKnowledgePointOwners: organization.knowledgePointOwnerControllerFindAll,
  createKnowledgePointOwner: organization.knowledgePointOwnerControllerCreate,
  deleteKnowledgePointOwner: organization.knowledgePointOwnerControllerRemove,
  createCopyKnowledgePointRelation: organization.knowledgePointOwnerControllerCopy,

  // submissions
  getSubmissionsForAssignment: organization.submissionControllerFindAllByAssignment,
  createNewSubmission: organization.submissionControllerCreate,
  submitSubmission: organization.submissionControllerSubmit,
  updateSubmission: organization.submissionControllerUpdate,
  submissionPublishingDenied: organization.submissionFlagControllerSetPublishingDeniedFlag,
  getAllSubmissions: organization.globalSubmissionControllerFindAll,
  reprocessSubmission: organization.submissionControllerReprocess,

  // video submissions
  uploadVideo: organization.submissionControllerUploadVideo,
  getVideo: organization.submissionControllerGetVideo,
  commitVideoSubmission: organization.submissionControllerCommitVideoSubmission,
  deleteVideo: organization.submissionControllerDeleteVideo,

  // video comments - using Next.js API routes
  getVideoComments: async (
    submissionId: string,
    organization: string,
    classId: number,
    classTopicId: number,
    assignmentId: number,
    studentId?: number
  ) => {
    const response = await fetch(
      `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video/comments${studentId ? `?studentId=${studentId}` : ''}`
    )
    if (!response.ok) {
      console.error('Failed to fetch video comments:', response.status, response.statusText)
      return []
    }
    const data = await response.json()
    // Ensure we always return an array
    return Array.isArray(data) ? data : []
  },
  addVideoComment: async (
    submissionId: string,
    organization: string,
    classId: number,
    classTopicId: number,
    assignmentId: number,
    data: any,
    studentId?: number
  ) => {
    const response = await fetch(
      `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video/comments${studentId ? `?studentId=${studentId}` : ''}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }
    )
    return response.json()
  },
  addStudentVideoComment: async (
    submissionId: string,
    organization: string,
    classId: number,
    classTopicId: number,
    assignmentId: number,
    data: any,
    studentId?: number
  ) => {
    const response = await fetch(
      `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video/comments/student${studentId ? `?studentId=${studentId}` : ''}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }
    )
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(errorText || 'Failed to create student video comment')
    }
    return response.json()
  },
  updateVideoComment: async (
    commentId: number,
    organization: string,
    classId: number,
    classTopicId: number,
    assignmentId: number,
    submissionId: string,
    data: any,
    studentId?: number
  ) => {
    const response = await fetch(
      `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video/comments/${commentId}${studentId ? `?studentId=${studentId}` : ''}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }
    )
    return response.json()
  },
  updateStudentVideoComment: async (
    commentId: number,
    organization: string,
    classId: number,
    classTopicId: number,
    assignmentId: number,
    submissionId: string,
    data: any,
    studentId?: number
  ) => {
    const response = await fetch(
      `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video/comments/${commentId}/student${studentId ? `?studentId=${studentId}` : ''}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }
    )
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(errorText || 'Failed to update student video comment')
    }
    return response.json()
  },
  deleteVideoComment: async (
    commentId: number,
    organization: string,
    classId: number,
    classTopicId: number,
    assignmentId: number,
    submissionId: string,
    studentId?: number
  ) => {
    const response = await fetch(
      `/api/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${submissionId}/video/comments/${commentId}${studentId ? `?studentId=${studentId}` : ''}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      }
    )
    return response.json()
  },

  // bookmarks
  createBookmark: organization.bookmarkControllerCreate,
  deleteBookmark: organization.bookmarkControllerRemove,
  patchBookmark: organization.bookmarkControllerUpdate,
  getBookmarks: organization.bookmarkControllerFindAll,
  postReorderBookmark: organization.bookmarkControllerReorderBookmarks,

  // insights
  getStudentInsightsStatistics: organization.statisticsControllerGetInsightsForStudent,
  getStudentInsightsRubrics: organization.statisticsControllerGetRubricsForStudent,
  getStudentInsightsMatrix: organization.statisticsControllerGetMatrixForStudent,
  getCoachInsightsStatistics: organization.statisticsControllerGetInsightsForCoach,
  getCoachInsightsRubrics: organization.statisticsControllerGetRubricsForCoach,
  getCoachInsightsMatrix: organization.statisticsControllerGetMatrixForCoach,

  // dashboard
  getAdminDashboard: organization.administratorControllerGetAdministratorDashboard,
  getStudentDashboard: organization.studentControllerGetStudentDashboard,
  getStudentCalendar: organization.studentControllerGetStudentCalendar,

  // students
  getCoachStudents: organization.myStudentControllerFindMyStudents,

  // search
  getSearch: organization.searchControllerSearch,

  // notifications
  getNotifications: notifications.notificationsGlobalControllerFindAllGlobalNotifications,
  getNotificationsEmails: notifications.notificationsGlobalControllerFindAllEmails,
  acknowledgeNotification: notifications.notificationsGlobalControllerDismissNotification,

  // documents
  getDocumentsDirect: organization.documentsControllerGetDocument,
  getDocumentTagTypes: organization.documentTagControllerFindAllTypes,
  getDocumentsTagsById: organization.documentTagControllerFindAllByOwnerId,
  getDocumentStaticAttributeDataTypes: organization.documentTagControllerFindAllAttributeDataTypes,
  getDocumentStaticFieldTypes: organization.documentTagControllerFindAllFieldTypes,
  getDocumentStaticKeywordTypes: organization.documentTagControllerFindAllKeywordTypes,
  getDocumentStaticTypeScopes: organization.documentTagControllerFindAllTypeScopes,
  createDocumentTagType: organization.documentTagControllerCreateType,
  updateDocumentTagType: organization.documentTagControllerUpdateType,
  removeDocumentTagType: organization.documentTagControllerRemoveType,

  // document publish
  createDocumentPublish: organization.documentsPublishControllerPublishDocument,

  // rubric names
  getRubricNames: organization.rubricNameControllerFindAll,
  createRubricName: organization.rubricNameControllerCreate,
  updateRubricName: organization.rubricNameControllerUpdate,
  deleteRubricName: organization.rubricNameControllerRemove,

  // rubric types
  getRubricTypes: organization.rubricTypeControllerFindAll,
  createRubricType: organization.rubricTypeControllerCreate,
  updateRubricType: organization.rubricTypeControllerUpdate,
  deleteRubricType: organization.rubricTypeControllerRemove,

  // parent
  getParentChildren: organization.parentControllerFindMyChildren,
  getParentStudent: organization.parentControllerGetStudent,
  createParentStudent: organization.parentControllerCreateStudent,
  updateParentStudent: organization.parentControllerUpdateStudent,
  resendInvitationStudent: organization.parentControllerResendInvitation,

  // --------ORGANIZATION ADMIN ------------ //
  getAdminCoaches: organization.adminCoachControllerFindCoaches,
  getAdminCoachStudents: organization.adminCoachControllerFindCoachStudents,
  deleteAdminCoach: organization.adminCoachControllerDeleteCoach,
  createAdminCoach: organization.adminCoachControllerCreateCoach,
  updateAdminCoach: organization.adminCoachControllerUpdateCoach,

  // students
  getStudents: organization.adminStudentControllerFindStudents,
  studentAssignCoach: organization.adminStudentControllerAssignCoach,
  studentAssignClassCoach: organization.adminStudentControllerAssignStudentClassCoach,
  createAdminStudentRelationship: organization.adminUserControllerCreateRelationship,
  getSpecificStudent: organization.adminStudentControllerFindOne,
  createStudentNote: organization.adminStudentNotesControllerCreate,
  deleteStudentNote: organization.adminStudentNotesControllerDelete,
  updateStudentNote: organization.adminStudentNotesControllerUpdate,
  getStudentNotes: organization.adminStudentNotesControllerFindStudents,
  updateStudentProfile: organization.adminStudentControllerUpdateStudent,
  getAdminStudentSiblings: organization.adminStudentControllerFindSiblings,

  // enrollment
  getAdminStudentEnrollments: organization.adminEnrollmentControllerFindAllForStudent,
  createAdminStudentEnrollmentCourse: organization.adminEnrollmentControllerEnrollStudentToCourse,
  createAdminStudentEnrollmentClass: organization.adminEnrollmentControllerEnrollStudentToClass,
  removeAdminStudentEnrollmentCourse: organization.adminEnrollmentControllerRemoveStudentFromCourse,
  removeAdminStudentEnrollmentClass: organization.adminEnrollmentControllerRemoveStudentFromClass,

  // promo codes
  getAdminPromoCodes: organization.promoCodesControllerFindAll,
  createAdminPromoCode: organization.promoCodesControllerCreate,
  updateAdminPromoCode: organization.promoCodesControllerUpdate,
  deleteAdminPromoCode: organization.promoCodesControllerDelete,

  // programs
  getAdminPrograms: organization.programsControllerFindAll,
  getAdminSubscriptionPlans: async (organization: string, params?: any) => {
    const response = await fetch(`/api/${organization}/payments/subscriptions/plans/admin`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        ...(params?.headers || {})
      },
      signal: params?.signal
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to fetch subscription plans')
    }
    return response.json()
  },
  getAdminUserSubscriptions: async (organization: string, params?: any) => {
    const response = await fetch(`/api/${organization}/payments/subscriptions/users/admin`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        ...(params?.headers || {})
      },
      signal: params?.signal
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to fetch admin user subscriptions')
    }
    return response.json()
  },
  createAdminSubscriptionPlan: async (
    organization: string,
    body: { billingInterval: 'month' | 'year'; priceUSD: number },
    params?: any
  ) => {
    const response = await fetch(`/api/${organization}/payments/subscriptions/plans`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        ...(params?.headers || {})
      },
      body: JSON.stringify(body),
      signal: params?.signal
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to create subscription plan')
    }
    return response.json()
  },
  updateAdminSubscriptionPlanPrice: async (
    organization: string,
    subscriptionPlanId: number,
    body: { priceUSD: number },
    params?: any
  ) => {
    const response = await fetch(
      `/api/${organization}/payments/subscriptions/plans/${subscriptionPlanId}/price`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
          ...(params?.headers || {})
        },
        body: JSON.stringify(body),
        signal: params?.signal
      }
    )
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to update subscription plan price')
    }
    return response.json()
  },
  updateAdminSubscriptionPlanActive: async (
    organization: string,
    subscriptionPlanId: number,
    body: { active: boolean },
    params?: any
  ) => {
    const response = await fetch(
      `/api/${organization}/payments/subscriptions/plans/${subscriptionPlanId}/active`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
          ...(params?.headers || {})
        },
        body: JSON.stringify(body),
        signal: params?.signal
      }
    )
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to update subscription plan active status')
    }
    return response.json()
  },
  deleteAdminSubscriptionPlan: async (
    organization: string,
    subscriptionPlanId: number,
    params?: any
  ) => {
    const response = await fetch(
      `/api/${organization}/payments/subscriptions/plans/${subscriptionPlanId}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
          ...(params?.headers || {})
        },
        signal: params?.signal
      }
    )
    if (!response.ok) {
      let errorData
      try {
        errorData = await response.json()
      } catch {
        errorData = { message: `HTTP ${response.status}: ${response.statusText}` }
      }
      const error = new Error(
        errorData.message || errorData.error || 'Failed to delete subscription plan'
      )
      ;(error as any).response = { data: errorData, status: response.status }
      throw error
    }
    return response.json()
  },
  createAdminProgram: organization.programsControllerCreate,
  updateAdminProgram: organization.programsControllerUpdate,
  deleteAdminProgram: organization.programsControllerDelete,

  // courses
  getAdminCourses: organization.coursesControllerFindAllForAdmin,
  createAdminCourse: organization.coursesControllerCreateForAdmin,
  updateAdminCourse: organization.coursesControllerUpdateForAdmin,
  deleteAdminCourse: organization.coursesControllerDeleteForAdmin,

  // users
  updateAdminUserGuardian: organization.adminUserControllerUpdateUserGuardian,
  getAdminStudents: organization.adminStudentControllerFindStudents,
  createAdminStudentAssignCoach: organization.adminStudentControllerAssignCoach,
  getAdminSpecificStudent: organization.adminStudentControllerFindOne,
  createAdminStudentNote: organization.adminStudentNotesControllerCreate,
  deleteAdminStudentNote: organization.adminStudentNotesControllerDelete,
  updateAdminStudentNote: organization.adminStudentNotesControllerUpdate,
  getAdminStudentNotes: organization.adminStudentNotesControllerFindStudents,
  updateAdminStudentProfile: organization.adminStudentControllerUpdateStudent,
  getAdminOrganizationUsers: organization.adminUserControllerFindUsers,
  createAdminOrganizationUser: organization.adminUserControllerCreate,
  updateAdminOrganizationUser: organization.adminUserControllerUpdate,
  updateAdminOrganizationForceVerifyAttributes:
    organization.adminUserControllerForceSetVerifiedAttributes,
  setEnabledAdminOrganizationUser: organization.adminUserControllerSetEnabled,
  resetPasswordAdminOrganizationUser: organization.adminUserControllerResetPassword,
  removeAccessCodeAdminOrganizationUser: organization.adminUserControllerRemoveAccessCode,
  removeAdminOrganizationUser: organization.adminUserControllerDeleteUser,
  setPasswordExpiredAdminOrganizationUser: organization.adminUserControllerSetPasswordExpired,
  resetAccessCodeAdminOrganizationUser: organization.adminUserControllerRemoveAccessCode,
  forceLogoutAdminOrganizationUser: organization.adminUserControllerForceLogout,
  updateAdminUserAccessCode: organization.adminUserControllerResetAccessCode,
  updateAdminUserPassword: organization.adminUserControllerSetPassword,
  getAdminOrganizationClassTopics: organization.globalClassTopicControllerFindAllForAdmin,
  createOrganizationAdministratorEnableLocalAdmin: organization.adminUserControllerGrantLocalAdmin,
  createOrganizationAdministratorEnableLocalSuperAdmin:
    organization.adminUserControllerGrantLocalSuperAdmin,
  updateOrganizationAdministratorReinitializeInsights:
    organization.adminUserControllerCleanStudentStatistics,
  updateOrganizationAdministratorReinitializeUser: organization.adminUserControllerCleanStudentData,
  userUnlinkGoogleAccount: organization.userControllerUnlinkGoogleAccount,
  userLinkGoogleAccount: organization.userControllerLinkGoogleAccount,

  // dynamic filters
  getAdminFiltersClasses: organization.dynamicFiltersControllerFindAllForAdminClasses,
  getAdminFiltersLessons: organization.dynamicFiltersControllerFindAllForAdminLessons,
  getAdminFiltersAssignments: organization.dynamicFiltersControllerFindAllForAdminAssignments,
  getAdminFiltersCoaches: organization.dynamicFiltersControllerFindAllForAdminCoaches,
  getAdminFiltersStudents: organization.dynamicFiltersControllerFindAllForAdminStudents,
  getAdminFiltersClassesWithProgramCourse:
    organization.dynamicFiltersControllerFindAllForAdminClasses,
  getAdminFiltersKnowledgePointClassifications:
    organization.dynamicFiltersControllerFindAllForAdminKnowledgePointClassifications,
  getCoachFiltersAssignmentClassifications:
    organization.dynamicFiltersControllerFindAllForCoachAssignmentClassifications,
  getCoachFiltersStudents: organization.dynamicFiltersControllerFindAllForCoachStudents,
  getCoachFiltersLessons: organization.dynamicFiltersControllerFindAllForCoachLessons,
  getCoachFiltersWeekNumbers: organization.dynamicFiltersControllerFindAllWeekNumbersForCoach,
  getStudentFiltersLessons: organization.dynamicFiltersControllerFindAllForStudentsLessons,

  // documents multipart
  multiPartInitiate: organization.documentMultipartControllerInitiateUpload,
  multiPartComplete: organization.documentMultipartControllerCompleteUpload,
  multiPartAbort: organization.documentMultipartControllerAbortUpload,

  // special case - letterlyAdministrator but can be used by admins?
  updateAdminOrganization: letterlyAdministrator.organizationControllerUpdateAdmin,

  // -------------- LETTERLY ADMINISTRATOR -------------- //
  getLetterlyAdministratorDashboard:
    letterlyAdministrator.letterlyAdministratorControllerGetLetterlyAdministratorDashboard,
  getAdminOrganizations: letterlyAdministrator.organizationControllerFindAll,
  getAdminOrganization: letterlyAdministrator.organizationControllerFindOne,
  createAdminOrganization: letterlyAdministrator.organizationControllerCreate,
  deleteAdminOrganization: letterlyAdministrator.organizationControllerRemove,
  getAdminOrganizationCategories: letterlyAdministrator.organizationCategoryControllerFindAll,
  getAdminOrganizationConfiguration: letterlyAdministrator.configurationControllerFindOne,
  updateAdminOrganizationConfiguration: letterlyAdministrator.configurationControllerUpdate,
  getLetterlyAdministratorOrganizations: letterlyAdministrator.organizationControllerFindAll,
  getLetterlyAdministartorLogging: staticApi.authEventsControllerFindAll,
  getLetterlyAdministratorOrganization: letterlyAdministrator.organizationControllerFindOne,
  createLetterlyAdministratorOrganization: letterlyAdministrator.organizationControllerCreate,
  updateLetterlyAdministratorOrganization:
    letterlyAdministrator.organizationControllerUpdateByLetterlyAdmin,
  deleteLetterlyAdministratorOrganization: letterlyAdministrator.organizationControllerRemove,
  getLetterlyAdministratorOrganizationCategories:
    letterlyAdministrator.organizationCategoryControllerFindAll,
  getLetterlyAdministratorOrganizationConfiguration:
    letterlyAdministrator.configurationControllerFindOne,
  updateLetterlyAdministratorOrganizationConfiguration:
    letterlyAdministrator.configurationControllerUpdate,
  getLetterlyAdministratorOrganizationsRubricNames:
    letterlyAdministrator.organizationRubricNamesControllerFindAll,
  getLetterlyAdministratorUsers: letterlyAdministrator.letterlyAdministratorUserControllerFindUsers,
  createLetterlyAdministratorEnableLocalAdmin:
    letterlyAdministrator.letterlyAdministratorUserControllerGrantLocalAdmin,
  createLetterlyAdministratorEnableLocalSuperAdmin:
    letterlyAdministrator.letterlyAdministratorUserControllerGrantLocalSuperAdmin,
  createLetterlyAdministratorEnableLetterlyAdmin:
    letterlyAdministrator.letterlyAdministratorUserControllerGrantLetterlyAdmin,
  createLetterlyAdministratorUser: letterlyAdministrator.letterlyAdministratorUserControllerCreate,
  updateLetterlyAdministratorUser: letterlyAdministrator.letterlyAdministratorUserControllerUpdate,
  setLetterlyAdministratorEnabledUser:
    letterlyAdministrator.letterlyAdministratorUserControllerSetEnabled,
  resetPasswordLetterlyAdministratorUser:
    letterlyAdministrator.letterlyAdministratorUserControllerResetPassword,
  resetAccessCodeLetterlyAdministratorUser:
    letterlyAdministrator.letterlyAdministratorUserControllerResetAccessCode,
  updateLetterlyAdministratorUserPassword:
    letterlyAdministrator.letterlyAdministratorUserControllerSetPassword,
  updateLetterlyAdministratorForceVerifyAttributes:
    letterlyAdministrator.letterlyAdministratorUserControllerForceSetVerifiedAttributes,
  removeLetterlyAdministratorAccessCode:
    letterlyAdministrator.letterlyAdministratorUserControllerRemoveAccessCode,
  setPasswordExpiredLetterlyAdministratorUser:
    letterlyAdministrator.letterlyAdministratorUserControllerSetPasswordExpired,
  forceLogoutLetterlyAdministratorUser:
    letterlyAdministrator.letterlyAdministratorUserControllerForceLogout,

  // -------------- STATIC -------------- //
  getTimezones: staticApi.timezoneControllerFindAll,
  getCities: staticApi.cityControllerFindAll,
  getCountries: staticApi.countryControllerFindAll,
  getPostalCodes: staticApi.postalCodeControllerFindAll,
  getState: staticApi.stateProvinceControllerFindAll,
  getFilters: staticApi.filtersControllerFindAll,
  getCoachFilters: staticApi.filtersControllerFindAllForCoach,
  getAdminFilters: staticApi.filtersControllerFindAllForAdmin,
  getSupportedLanguages: staticApi.languageControllerGetSupportedLanguages,

  // --- USERS ---- //
  getUserProfile: users.userGlobalControllerFindOne,
  updateUserProfile: users.userGlobalControllerUpdate,
  updateUserPassword: users.userGlobalControllerChangePassword,
  confirmEmail: users.userGlobalControllerConfirmChangeEmail,
  updateUserEmail: users.userGlobalControllerChangeEmail,
  updateUserPhoneNumber: users.userGlobalControllerChangePhone,
  confirmPhone: users.userGlobalControllerConfirmChangePhone,
  resendEmailConfirmationCode: users.userGlobalControllerResendEmailConfirmationCode,
  resendPhoneConfirmationCode: users.userGlobalControllerResendPhoneConfirmationCode
}
