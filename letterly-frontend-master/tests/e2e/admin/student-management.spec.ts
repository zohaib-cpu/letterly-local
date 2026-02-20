import { test, expect } from '@playwright/test'
import { getUser } from '../config/users'
import {
  loginAs,
  navigateToAdmin,
  generateTestUser,
  generateTestClass,
  generateTestAssignment,
  fillField,
  clickButton,
  verifySuccessMessage
} from '../helpers/test-utils'

test.describe('Admin Student Management', () => {
  test.beforeEach(async ({ page }) => {
    // Clear any existing session storage/cookies
    await page.context().clearCookies()

    // Safe storage clearing - only clear if we have a valid page context
    try {
      await page.evaluate(() => {
        if (typeof localStorage !== 'undefined') {
          localStorage.clear()
        }
        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.clear()
        }
      })
    } catch (error) {
      // Ignore security errors when trying to clear storage on invalid origins
      console.debug('Storage clearing skipped due to security restrictions')
    }

    // Login as admin
    const adminUser = getUser('admin')
    await loginAs(page, adminUser.email, adminUser.password)
    await navigateToAdmin(page)
  })

  test('should create a new student', async ({ page }) => {
    const testStudent = generateTestUser('student', 'NewStudent')

    // Navigate to student management
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all students")')

    // Click add/create student button
    await clickButton(page, 'Add Student')

    // Fill student form
    await fillField(page, 'firstName', testStudent.firstName)
    await fillField(page, 'lastName', testStudent.lastName)
    await fillField(page, 'email', testStudent.email)

    // Submit form
    await clickButton(page, 'Create')

    // Verify success message
    await verifySuccessMessage(page, 'Student created successfully')

    // Verify student appears in list
    await expect(page.locator(`text=${testStudent.firstName}`)).toBeVisible()
    await expect(page.locator(`text=${testStudent.email}`)).toBeVisible()
  })

  test('should add student to a class', async ({ page }) => {
    const testStudent = generateTestUser('student', 'ClassStudent')
    const testClass = generateTestClass('TestClass')

    // First create a class
    await page.click('button:has-text("Classes")')
    await clickButton(page, 'Add Class')

    await fillField(page, 'name', testClass.name)
    await fillField(page, 'description', testClass.description)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Class created')

    // Then create a student
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all students")')
    await clickButton(page, 'Add Student')

    await fillField(page, 'firstName', testStudent.firstName)
    await fillField(page, 'lastName', testStudent.lastName)
    await fillField(page, 'email', testStudent.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Student created')

    // Now add student to class
    const studentRow = page.locator(`tr:has-text("${testStudent.firstName}")`)
    await studentRow
      .locator(
        'button:has-text("Add to Class"), button:has-text("Assign"), [data-testid="add-to-class"]'
      )
      .click()

    // Select the class
    await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
    await clickButton(page, 'Add to Class')

    await verifySuccessMessage(page, 'Student added to class')
  })

  test('should add student to an assignment', async ({ page }) => {
    const testStudent = generateTestUser('student', 'AssignmentStudent')
    const testAssignment = generateTestAssignment('TestAssignment')

    // First create an assignment
    await page.click('button:has-text("Assignments")')
    await clickButton(page, 'Add Assignment')

    await fillField(page, 'name', testAssignment.name)
    await fillField(page, 'description', testAssignment.description)
    await fillField(page, 'instructions', testAssignment.instructions)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Assignment created')

    // Then create a student
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all students")')
    await clickButton(page, 'Add Student')

    await fillField(page, 'firstName', testStudent.firstName)
    await fillField(page, 'lastName', testStudent.lastName)
    await fillField(page, 'email', testStudent.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Student created')

    // Now add student to assignment
    const studentRow = page.locator(`tr:has-text("${testStudent.firstName}")`)
    await studentRow
      .locator(
        'button:has-text("Add to Assignment"), button:has-text("Assign"), [data-testid="add-to-assignment"]'
      )
      .click()

    // Select the assignment
    await page.click(`text=${testAssignment.name}, option:has-text("${testAssignment.name}")`)
    await clickButton(page, 'Assign')

    await verifySuccessMessage(page, 'Student assigned to assignment')
  })

  test('should bulk add multiple students to a class', async ({ page }) => {
    const testClass = generateTestClass('BulkClass')
    const students = [
      generateTestUser('student', 'BulkStudent1'),
      generateTestUser('student', 'BulkStudent2'),
      generateTestUser('student', 'BulkStudent3')
    ]

    // Create a class
    await page.click('button:has-text("Classes")')
    await clickButton(page, 'Add Class')

    await fillField(page, 'name', testClass.name)
    await fillField(page, 'description', testClass.description)
    await clickButton(page, 'Create')

    // Create students
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all students")')

    for (const student of students) {
      await clickButton(page, 'Add Student')
      await fillField(page, 'firstName', student.firstName)
      await fillField(page, 'lastName', student.lastName)
      await fillField(page, 'email', student.email)
      await clickButton(page, 'Create')
      await verifySuccessMessage(page, 'Student created')
    }

    // Bulk add students to class
    const bulkActionsSelectors = [
      'button:has-text("Bulk Actions")',
      'button:has-text("Select All")',
      '[data-testid="bulk-actions"]'
    ]

    // Try to find bulk actions functionality
    let bulkActionFound = false
    for (const selector of bulkActionsSelectors) {
      const element = page.locator(selector)
      if (await element.isVisible({ timeout: 2000 }).catch(() => false)) {
        await element.click()
        bulkActionFound = true
        break
      }
    }

    if (bulkActionFound) {
      // Select students (if checkboxes available)
      for (const student of students) {
        const checkbox = page.locator(`tr:has-text("${student.firstName}") input[type="checkbox"]`)
        if (await checkbox.isVisible({ timeout: 1000 }).catch(() => false)) {
          await checkbox.check()
        }
      }

      await clickButton(page, 'Add to Class')
      await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
      await clickButton(page, 'Add Selected')

      await verifySuccessMessage(page, 'Students added to class')
    } else {
      // If no bulk actions, add students individually
      for (const student of students) {
        const studentRow = page.locator(`tr:has-text("${student.firstName}")`)
        await studentRow
          .locator('button:has-text("Add to Class"), button:has-text("Assign")')
          .click()
        await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
        await clickButton(page, 'Add to Class')
        await verifySuccessMessage(page, 'Student added to class')
      }
    }
  })

  test('should edit student information', async ({ page }) => {
    const testStudent = generateTestUser('student', 'EditStudent')
    const updatedInfo = {
      firstName: generateTestUser('student', 'UpdatedStudent').firstName,
      lastName: 'UpdatedLastName',
      email: `updated.${testStudent.email}`
    }

    // Create student
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all students")')
    await clickButton(page, 'Add Student')

    await fillField(page, 'firstName', testStudent.firstName)
    await fillField(page, 'lastName', testStudent.lastName)
    await fillField(page, 'email', testStudent.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Student created')

    // Edit student
    const studentRow = page.locator(`tr:has-text("${testStudent.firstName}")`)
    await studentRow.locator('button:has-text("Edit"), [data-testid="edit-student"]').click()

    // Update information
    await page.fill(
      'input[name="firstName"], [data-testid="firstName-input"]',
      updatedInfo.firstName
    )
    await page.fill('input[name="lastName"], [data-testid="lastName-input"]', updatedInfo.lastName)
    await page.fill('input[name="email"], [data-testid="email-input"]', updatedInfo.email)

    await clickButton(page, 'Save')

    await verifySuccessMessage(page, 'Student updated')

    // Verify updated information appears
    await expect(page.locator(`text=${updatedInfo.firstName}`)).toBeVisible()
    await expect(page.locator(`text=${updatedInfo.email}`)).toBeVisible()
  })

  test('should remove student from class', async ({ page }) => {
    const testStudent = generateTestUser('student', 'RemoveStudent')
    const testClass = generateTestClass('RemoveClass')

    // Create class and student, then add student to class
    await page.click('button:has-text("Classes")')
    await clickButton(page, 'Add Class')
    await fillField(page, 'name', testClass.name)
    await fillField(page, 'description', testClass.description)
    await clickButton(page, 'Create')

    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all students")')
    await clickButton(page, 'Add Student')
    await fillField(page, 'firstName', testStudent.firstName)
    await fillField(page, 'lastName', testStudent.lastName)
    await fillField(page, 'email', testStudent.email)
    await clickButton(page, 'Create')

    // Add to class
    const studentRow = page.locator(`tr:has-text("${testStudent.firstName}")`)
    await studentRow.locator('button:has-text("Add to Class"), button:has-text("Assign")').click()
    await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
    await clickButton(page, 'Add to Class')
    await verifySuccessMessage(page, 'Student added to class')

    // Now remove from class
    await studentRow
      .locator(
        'button:has-text("Remove from Class"), button:has-text("Remove"), [data-testid="remove-from-class"]'
      )
      .click()

    // Confirm removal if confirmation dialog appears
    const confirmButtons = [
      'button:has-text("Confirm")',
      'button:has-text("Yes")',
      'button:has-text("Remove")',
      '[data-testid="confirm-remove"]'
    ]

    for (const selector of confirmButtons) {
      const button = page.locator(selector)
      if (await button.isVisible({ timeout: 2000 }).catch(() => false)) {
        await button.click()
        break
      }
    }

    await verifySuccessMessage(page, 'Student removed from class')
  })
})
