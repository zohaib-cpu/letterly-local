const STUDENT_ROUTE = {
  STUDENT_DASHBOARD: '/student',
  STUDENT_CLASSROOM: '/student/classroom',
  STUDENT_ARCHIVE: '/student/assignments/archive',
  STUDENT_ASSIGNMENTS: '/student/assignments',
  STUDENT_ASSIGNMENTS_ACITVITY_HISTORY: '/student/assignments/activity-history',
  STUDENT_ASSIGNMENT: '/student/assignments/assignment',
  STUDENT_TASKS: '/student/tasks',
  STUDENT_TASK: '/student/tasks/task',
  STUDENT_INSIGHTS: '/student/my-insights',
  STUDENT_BOOKMARKS: '/student/bookmarks',
  STUDENT_PORTFOLIO: '/student/portfolio',
  STUDENT_PROFILE: '/student/profile',
  STUDENT_COACH: '/student/coach',
  STUDENT_NOTIFICATIONS: '/student/notifications'
} as const

const COACH_ROUTE = {
  COACH_DASHBOARD: '/coach',
  COACH_ACITVITY_HISTORY: '/coach/activity-history',
  COACH_CLASSROOM_GUIDES: '/coach/classroom-guides',
  COACH_INSIGHTS: '/coach/my-insights',
  COACH_STUDENTS: '/coach/my-students',
  COACH_BOOKMARKS: '/coach/bookmarks',
  COACH_PROFILE: '/coach/profile',
  COACH_NOTIFICATIONS: '/coach/notifications'
} as const

const MASTER_COACH = {
  MASTER_COACH_DASHBOARD: '/master-coach'
} as const

const LETTERLY_ADMINISTRATOR_ROUTE = {
  LETTERLY_ADMINISTRATOR_DASHBOARD: '/letterly-administrator',
  LETTERLY_ADMINISTRATOR_ORGANIZATIONS: '/letterly-administrator/organizations',
  LETTERLY_ADMINISTRATOR_NOTIFICATIONS: '/letterly-administrator/notifications',
  LETTERLY_ADMINISTRATOR_PROFILE: '/letterly-administrator/profile',
  LETTERLY_ADMINISTRATOR_USERS: '/letterly-administrator/users',
  LETTERLY_ADMINISTRATOR_LOGGING: '/letterly-administrator/logging',
  LETTERLY_ADMINISTRATOR_CLASSES: '/classes',
  LETTERLY_ADMINISTRATOR_ASSIGNMENTS: '/letterly-administrator/assignments',
  ACTIVITY_HISTORY: '/activity-history',
  LETTERLY_ADMINISTRATOR_INSIGHTS: '/my-insights',
  LETTERLY_ADMINISTRATOR_BOOKMARKS: '/bookmarks',
  LETTERLY_ADMINISTRATOR_RUBRICS: '/rubrics',
  LETTERLY_ADMINISTRATOR_PROMO_CODES: '/promo-codes-management',
  LETTERLY_ADMINISTRATOR_BILLING_HISTORY: '/billing-history',
  LETTERLY_ADMINISTRATOR_SETTINGS: '/settings',
  LETTERLY_ADMINISTRATOR_STUDENTS: '/students',
  LETTERLY_ADMINISTRATOR_COACHES: '/coaches',
  LETTERLY_ADMINISTRATOR_ALL_USERS: '/all-users',
  LETTERLY_ADMINISTRATOR_DOCUMENT_TAGS: '/document-tag-management',
  LETTERLY_ADMINISTRATOR_KNOWLEDGE_POINTS: '/knowledge-points-management',
  LETTERLY_ADMINISTRATOR_PROGRAM: '/program-management',
  LETTERLY_ADMINISTRATOR_COURSES: '/courses-management'
} as const

const ADMIN_ROUTE = {
  ADMIN_DASHBOARD: '/admin',
  ADMIN_NOTIFICATIONS: '/admin/notifications',
  ADMIN_PROFILE: '/admin/profile',
  ADMIN_USERS: '/users',
  ADMIN_CLASSES: '/classes',
  ADMIN_ASSIGNMENTS: '/assignments',
  ACTIVITY_HISTORY: '/activity-history',
  ADMIN_INSIGHTS: '/my-insights',
  ADMIN_BOOKMARKS: '/bookmarks',
  ADMIN_RUBRICS: '/rubrics',
  ADMIN_PROMO_CODES: '/promo-codes-management',
  ADMIN_BILLING_HISTORY: '/billing-history',
  ADMIN_SUBSCRIPTION_PLANS: '/subscription-plans-management',
  ADMIN_USER_SUBSCRIPTIONS: '/user-subscriptions',
  ADMIN_SETTINGS: '/settings',
  ADMIN_STUDENTS: '/students',
  ADMIN_COACHES: '/coaches',
  ADMIN_PROGRAM: '/program-management',
  ADMIN_COURSES: '/courses-management',
  ADMIN_ALL_USERS: '/all-users',
  ADMIN_DOCUMENT_TAGS: '/document-tag-management',
  ADMIN_KNOWLEDGE_POINTS: '/knowledge-points-management',
  ADMIN_ORGANIZATION_SETTINGS: '/organization-settings'
} as const

const SUPER_ADMIN_ROUTE = {
  SUPER_ADMIN_DASHBOARD: '/super-admin',
  SUPER_ADMIN_NOTIFICATIONS: '/super-admin/notifications',
  SUPER_ADMIN_PROFILE: '/super-admin/profile',
  SUPER_ADMIN_USERS: '/users',
  SUPER_ADMIN_CLASSES: '/classes',
  SUPER_ADMIN_ASSIGNMENTS: '/assignments',
  ACTIVITY_HISTORY: '/activity-history',
  SUPER_ADMIN_INSIGHTS: '/my-insights',
  SUPER_ADMIN_BOOKMARKS: '/bookmarks',
  SUPER_ADMIN_RUBRICS: '/rubrics',
  SUPER_ADMIN_BILLING_HISTORY: '/billing-history',
  SUPER_ADMIN_SETTINGS: '/settings',
  SUPER_ADMIN_STUDENTS: '/students',
  SUPER_ADMIN_COACHES: '/coaches',
  SUPER_ADMIN_PROGRAM: '/program-management',
  SUPER_ADMIN_COURSES: '/courses-management',
  SUPER_ADMIN_ALL_USERS: '/all-users',
  SUPER_ADMIN_DOCUMENT_TAGS: '/document-tag-management',
  SUPER_ADMIN_KNOWLEDGE_POINTS: '/knowledge-points-management',
  SUPER_ADMIN_ORGANIZATION_SETTINGS: '/organization-settings'
} as const

const CURRENT_SCOPE_ROUTE = {
  CURRENT_SCOPE_CLASSROOM: '/classroom',
  CURRENT_SCOPE_ARCHIVE: '/assignments/archive',
  CURRENT_SCOPE_ASSIGNMENTS: '/assignments',
  CURRENT_SCOPE_ASSIGNMENT: '/assignments/assignment',
  CURRENT_SCOPE_TASKS: 'tasks',
  CURRENT_SCOPE_TASK: '/tasks/task',
  CURRENT_SCOPE_INSIGHTS: '/my-insights',
  CURRENT_SCOPE_BOOKMARKS: '/bookmarks',
  CURRENT_SCOPE_PORTFOLIO: '/portfolio',
  CURRENT_SCOPE_COACH: '/coach',
  CURRENT_SCOPE_PROFILE: '/profile',
  CURRENT_SCOPE_COACHES: '/coaches',
  CURRENT_SCOPE_STUDENTS: '/students',
  CURRENT_SCOPE_SETTINGS: '/settings',
  CURRENT_SCOPE_RUBRICS: '/rubrics',
  CURRENT_SCOPE_CLASSES: '/classes'
} as const

const PARENT_ROUTE = {
  PARENT_DASHBOARD: '/parent',
  PARENT_PROFILE: '/parent/profile',
  PARENT_NOTIFICATIONS: '/parent/notifications'
} as const

const GUARDIAN_ROUTE = {
  GUARDIAN_DASHBOARD: '/guardian'
} as const

const TEACHER_ROUTE = {
  TEACHER_DASHBOARD: '/teacher'
} as const

const COMMON_ROUTE = {
  ROOT: '/',
  LOGIN: '/login',
  NEW_PASSWORD: '/new-password',
  LOGOUT: '/logout',
  FOUR_O_FOUR: '/404',
  LOST_PASSWORD: '/lost-password',
  RESET_PASSWORD: '/reset-password',
  SEARCH: '/search',
  ASSIGNMENTS: '/assignments',
  CLASSES: '/classes',
  LESSONS: '/lessons',
  BOOKMARKS: '/bookmarks',
  USERS: '/users',
  ACCESS_RESTRICTED: '/access-restricted',
  CONFIRM_ACCOUNT: '/confirm-account',
  SIGN_UP: '/sign-up',
  SIGN_UP_STUDENT: `/sign-up/student`,
  SIGN_UP_PARENT: `/sign-up/parent`,
  SIGN_UP_ADMIN: '/sign-up/admin',
  SIGN_UP_COACH: `/sign-up/coach`,
  SUBSCRIPTION_SUCCESS: '/subscription/success',
  SUBSCRIPTION_CANCEL: '/subscription/cancel',
  SUBSCRIBE: '/subscribe'
} as const

const DISABLED_ROUTES = {
  API: '/api/auth/session'
} as const

export const Routes = {
  ...STUDENT_ROUTE,
  ...COACH_ROUTE,
  ...ADMIN_ROUTE,
  ...SUPER_ADMIN_ROUTE,
  ...LETTERLY_ADMINISTRATOR_ROUTE,
  ...MASTER_COACH,
  ...PARENT_ROUTE,
  ...GUARDIAN_ROUTE,
  ...CURRENT_SCOPE_ROUTE,
  ...TEACHER_ROUTE,
  ...COMMON_ROUTE,
  ...DISABLED_ROUTES
} as const
