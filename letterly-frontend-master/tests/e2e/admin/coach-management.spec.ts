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

test.describe('Admin Coach Management', () => {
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

  test('should create a new coach', async ({ page }) => {
    const testCoach = generateTestUser('coach', 'NewCoach')

    // Navigate to coach management
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')
    await page.click('button:has-text("See all coaches")')

    // Wait for coaches page to load and click add coach button
    await page.waitForTimeout(1000)
    await page.click('button:has-text("+ Coach")')

    // Fill coach form
    await fillField(page, 'firstName', testCoach.firstName)
    await fillField(page, 'lastName', testCoach.lastName)
    await fillField(page, 'email', testCoach.email)

    // Submit form
    await clickButton(page, 'Create')

    // Verify success message
    await verifySuccessMessage(page, 'Coach created successfully')

    // Verify coach appears in list
    await expect(page.locator(`text=${testCoach.firstName}`)).toBeVisible()
    await expect(page.locator(`text=${testCoach.email}`)).toBeVisible()
  })

  test('should assign coach to a class', async ({ page }) => {
    const testCoach = generateTestUser('coach', 'ClassCoach')
    const testClass = generateTestClass('CoachClass')

    // First create a class
    await page.click('button:has-text("Classes")')
    await clickButton(page, 'Add Class')

    await fillField(page, 'name', testClass.name)
    await fillField(page, 'description', testClass.description)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Class created')

    // Then create a coach
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')
    await clickButton(page, '+ Coach')

    await fillField(page, 'firstName', testCoach.firstName)
    await fillField(page, 'lastName', testCoach.lastName)
    await fillField(page, 'email', testCoach.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Coach created')

    // Now assign coach to class
    const coachRow = page.locator(`tr:has-text("${testCoach.firstName}")`)
    await coachRow
      .locator(
        'button:has-text("Assign to Class"), button:has-text("Assign"), [data-testid="assign-to-class"]'
      )
      .click()

    // Select the class
    await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
    await clickButton(page, 'Assign to Class')

    await verifySuccessMessage(page, 'Coach assigned to class')
  })

  test('should assign coach to supervise an assignment', async ({ page }) => {
    const testCoach = generateTestUser('coach', 'AssignmentCoach')
    const testAssignment = generateTestAssignment('CoachAssignment')

    // First create an assignment
    await page.click('button:has-text("Assignments")')
    await clickButton(page, 'Add Assignment')

    await fillField(page, 'name', testAssignment.name)
    await fillField(page, 'description', testAssignment.description)
    await fillField(page, 'instructions', testAssignment.instructions)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Assignment created')

    // Then create a coach
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')
    await clickButton(page, '+ Coach')

    await fillField(page, 'firstName', testCoach.firstName)
    await fillField(page, 'lastName', testCoach.lastName)
    await fillField(page, 'email', testCoach.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Coach created')

    // Now assign coach to supervise assignment
    const coachRow = page.locator(`tr:has-text("${testCoach.firstName}")`)
    await coachRow
      .locator(
        'button:has-text("Assign to Assignment"), button:has-text("Supervise"), [data-testid="assign-to-assignment"]'
      )
      .click()

    // Select the assignment
    await page.click(`text=${testAssignment.name}, option:has-text("${testAssignment.name}")`)
    await clickButton(page, 'Assign')

    await verifySuccessMessage(page, 'Coach assigned to assignment')
  })

  test('should bulk assign multiple coaches to a class', async ({ page }) => {
    const testClass = generateTestClass('BulkCoachClass')
    const coaches = [
      generateTestUser('coach', 'BulkCoach1'),
      generateTestUser('coach', 'BulkCoach2'),
      generateTestUser('coach', 'BulkCoach3')
    ]

    // Create a class
    await page.click('button:has-text("Classes")')
    await clickButton(page, 'Add Class')

    await fillField(page, 'name', testClass.name)
    await fillField(page, 'description', testClass.description)
    await clickButton(page, 'Create')

    // Create coaches
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')

    for (const coach of coaches) {
      await clickButton(page, '+ Coach')
      await fillField(page, 'firstName', coach.firstName)
      await fillField(page, 'lastName', coach.lastName)
      await fillField(page, 'email', coach.email)
      await clickButton(page, 'Create')
      await verifySuccessMessage(page, 'Coach created')
    }

    // Bulk assign coaches to class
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
      // Select coaches (if checkboxes available)
      for (const coach of coaches) {
        const checkbox = page.locator(`tr:has-text("${coach.firstName}") input[type="checkbox"]`)
        if (await checkbox.isVisible({ timeout: 1000 }).catch(() => false)) {
          await checkbox.check()
        }
      }

      await clickButton(page, 'Assign to Class')
      await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
      await clickButton(page, 'Assign Selected')

      await verifySuccessMessage(page, 'Coaches assigned to class')
    } else {
      // If no bulk actions, assign coaches individually
      for (const coach of coaches) {
        const coachRow = page.locator(`tr:has-text("${coach.firstName}")`)
        await coachRow
          .locator('button:has-text("Assign to Class"), button:has-text("Assign")')
          .click()
        await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
        await clickButton(page, 'Assign to Class')
        await verifySuccessMessage(page, 'Coach assigned to class')
      }
    }
  })

  test('should edit coach information', async ({ page }) => {
    const testCoach = generateTestUser('coach', 'EditCoach')
    const updatedInfo = {
      firstName: generateTestUser('coach', 'UpdatedCoach').firstName,
      lastName: 'UpdatedLastName',
      email: `updated.${testCoach.email}`
    }

    // Create coach
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')
    await clickButton(page, '+ Coach')

    await fillField(page, 'firstName', testCoach.firstName)
    await fillField(page, 'lastName', testCoach.lastName)
    await fillField(page, 'email', testCoach.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Coach created')

    // Edit coach
    const coachRow = page.locator(`tr:has-text("${testCoach.firstName}")`)
    await coachRow.locator('button:has-text("Edit"), [data-testid="edit-coach"]').click()

    // Update information
    await page.fill(
      'input[name="firstName"], [data-testid="firstName-input"]',
      updatedInfo.firstName
    )
    await page.fill('input[name="lastName"], [data-testid="lastName-input"]', updatedInfo.lastName)
    await page.fill('input[name="email"], [data-testid="email-input"]', updatedInfo.email)

    await clickButton(page, 'Save')

    await verifySuccessMessage(page, 'Coach updated')

    // Verify updated information appears
    await expect(page.locator(`text=${updatedInfo.firstName}`)).toBeVisible()
    await expect(page.locator(`text=${updatedInfo.email}`)).toBeVisible()
  })

  test('should remove coach from class', async ({ page }) => {
    const testCoach = generateTestUser('coach', 'RemoveCoach')
    const testClass = generateTestClass('RemoveCoachClass')

    // Create class and coach, then assign coach to class
    await page.click('button:has-text("Classes")')
    await clickButton(page, 'Add Class')
    await fillField(page, 'name', testClass.name)
    await fillField(page, 'description', testClass.description)
    await clickButton(page, 'Create')

    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')
    await clickButton(page, '+ Coach')
    await fillField(page, 'firstName', testCoach.firstName)
    await fillField(page, 'lastName', testCoach.lastName)
    await fillField(page, 'email', testCoach.email)
    await clickButton(page, 'Create')

    // Assign to class
    const coachRow = page.locator(`tr:has-text("${testCoach.firstName}")`)
    await coachRow.locator('button:has-text("Assign to Class"), button:has-text("Assign")').click()
    await page.click(`text=${testClass.name}, option:has-text("${testClass.name}")`)
    await clickButton(page, 'Assign to Class')
    await verifySuccessMessage(page, 'Coach assigned to class')

    // Now remove from class
    await coachRow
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

    await verifySuccessMessage(page, 'Coach removed from class')
  })

  test('should set coach permissions and roles', async ({ page }) => {
    const testCoach = generateTestUser('coach', 'PermissionCoach')

    // Create coach
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')
    await clickButton(page, '+ Coach')

    await fillField(page, 'firstName', testCoach.firstName)
    await fillField(page, 'lastName', testCoach.lastName)
    await fillField(page, 'email', testCoach.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Coach created')

    // Edit coach permissions
    const coachRow = page.locator(`tr:has-text("${testCoach.firstName}")`)
    await coachRow
      .locator(
        'button:has-text("Permissions"), button:has-text("Roles"), [data-testid="edit-permissions"]'
      )
      .click()

    // Set permissions (checkboxes or toggles)
    const permissions = [
      'Can Grade Assignments',
      'Can View All Students',
      'Can Create Assignments',
      'Can Manage Class'
    ]

    for (const permission of permissions) {
      const checkbox = page.locator(
        `input[type="checkbox"] + label:has-text("${permission}"), label:has-text("${permission}") input[type="checkbox"]`
      )
      if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        await checkbox.check()
      }
    }

    await clickButton(page, 'Save Permissions')

    await verifySuccessMessage(page, 'Coach permissions updated')
  })

  test('should view coach activity and statistics', async ({ page }) => {
    const testCoach = generateTestUser('coach', 'StatsCoach')

    // Create coach
    await page.click('button:has-text("Users")')
    await page.click('button:has-text("See all coaches")')
    await clickButton(page, '+ Coach')

    await fillField(page, 'firstName', testCoach.firstName)
    await fillField(page, 'lastName', testCoach.lastName)
    await fillField(page, 'email', testCoach.email)
    await clickButton(page, 'Create')

    await verifySuccessMessage(page, 'Coach created')

    // View coach details/statistics
    const coachRow = page.locator(`tr:has-text("${testCoach.firstName}")`)
    await coachRow
      .locator(
        'button:has-text("View Details"), button:has-text("Statistics"), [data-testid="view-coach"]'
      )
      .click()

    // Verify coach details page or modal opens
    const detailsElements = [
      page.locator('text=Coach Details'),
      page.locator('text=Activity Summary'),
      page.locator('text=Classes Assigned'),
      page.locator('text=Assignments Supervised'),
      page.locator(`text=${testCoach.firstName} ${testCoach.lastName}`)
    ]

    // At least one details element should be visible
    let foundDetails = false
    for (const element of detailsElements) {
      try {
        await element.waitFor({ state: 'visible', timeout: 5000 })
        foundDetails = true
        break
      } catch {
        // Continue to next element
      }
    }

    expect(foundDetails).toBe(true)
  })
})
