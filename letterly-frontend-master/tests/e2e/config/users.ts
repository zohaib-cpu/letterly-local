export interface TestUser {
  email: string
  password: string
  role: 'admin' | 'coach' | 'student'
  firstName?: string
  lastName?: string
}

export const testUsers: Record<string, TestUser> = {
  admin: {
    email: 'harrisonadmin@letterly.com',
    password: 'Test123!',
    role: 'admin',
    firstName: 'Harrison',
    lastName: 'Admin'
  },
  // Additional test users can be added here as needed
  testCoach: {
    email: 'testcoach@letterly.com',
    password: 'Test123!',
    role: 'coach',
    firstName: 'Test',
    lastName: 'Coach'
  },
  testStudent: {
    email: 'teststudent@letterly.com',
    password: 'Test123!',
    role: 'student',
    firstName: 'Test',
    lastName: 'Student'
  }
}

export const getUser = (userType: keyof typeof testUsers): TestUser => {
  const user = testUsers[userType]
  if (!user) {
    throw new Error(`User type "${userType}" not found in test configuration`)
  }
  return user
}
