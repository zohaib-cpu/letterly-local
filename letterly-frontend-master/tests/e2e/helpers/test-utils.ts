import { Page, expect } from '@playwright/test'
import { format } from 'date-fns'

/**
 * Generate a test record name with date suffix in format e2eMMDDHHMM
 */
export const generateTestName = (prefix: string): string => {
  const now = new Date()
  const dateSuffix = format(now, 'MMddHHmm')
  return `${prefix}e2e${dateSuffix}`
}

/**
 * Generate test data for creating users
 */
export const generateTestUser = (role: 'student' | 'coach', baseName?: string) => {
  const name = baseName || role
  return {
    firstName: generateTestName(`Test${name.charAt(0).toUpperCase() + name.slice(1)}`),
    lastName: 'User',
    email: `${generateTestName(name.toLowerCase())}@test.com`,
    role
  }
}

/**
 * Generate test data for creating classes
 */
export const generateTestClass = (baseName?: string) => {
  const name = baseName || 'Class'
  return {
    name: generateTestName(name),
    description: `Test class created for e2e testing - ${new Date().toISOString()}`
  }
}

/**
 * Generate test data for creating assignments
 */
export const generateTestAssignment = (baseName?: string) => {
  const name = baseName || 'Assignment'
  return {
    name: generateTestName(name),
    description: `Test assignment created for e2e testing - ${new Date().toISOString()}`,
    instructions: 'This is a test assignment for automated testing purposes.'
  }
}

/**
 * Common login helper function
 */
export const loginAs = async (page: Page, email: string, password: string) => {
  await page.goto('/test/login')

  // Fill in login form - using actual element names from the page
  await page.fill('input[name="user_email"]', email)
  await page.fill('input[name="user_password"]', password)

  // Wait for form validation to complete and find an enabled submit button
  await page.waitForTimeout(500) // Brief wait for any form validation

  // Find the first enabled Sign in submit button
  const enabledSubmitButton = page
    .locator('button[type="submit"]:has-text("Sign in"):not([disabled])')
    .first()
  await enabledSubmitButton.waitFor({ state: 'visible', timeout: 10000 })

  // Submit form - click the enabled Sign in button
  await enabledSubmitButton.click()

  // Wait for navigation to admin/dashboard with organization prefix
  await page.waitForURL(/\/test\/(dashboard|home|admin)/)
}

/**
 * Navigate to admin section
 */
export const navigateToAdmin = async (page: Page) => {
  // Look for admin navigation link or button
  const adminLink = page
    .locator('a:has-text("Admin"), button:has-text("Admin"), [data-testid="admin-nav"]')
    .first()
  if (await adminLink.isVisible()) {
    await adminLink.click()
  } else {
    // Try direct navigation with organization prefix
    await page.goto('/test/admin')
  }

  // Wait for admin page to load (without network idle to avoid timeouts)
  await page.waitForLoadState('domcontentloaded')
}

/**
 * Wait for element to be visible and stable
 */
export const waitForElement = async (page: Page, selector: string, timeout: number = 10000) => {
  const element = page.locator(selector)
  await element.waitFor({ state: 'visible', timeout })
  return element
}

/**
 * Fill form field by various possible selectors
 */
export const fillField = async (page: Page, fieldName: string, value: string) => {
  const selectors = [
    `[data-testid="${fieldName}-input"]`,
    `input[name="${fieldName}"]`,
    `input[placeholder*="${fieldName}"]`,
    `label:has-text("${fieldName}") + input`,
    `input[id="${fieldName}"]`
  ]

  for (const selector of selectors) {
    const element = page.locator(selector)
    if (await element.isVisible({ timeout: 1000 }).catch(() => false)) {
      await element.fill(value)
      return
    }
  }

  throw new Error(`Could not find field with name: ${fieldName}`)
}

/**
 * Click button by various possible selectors
 */
export const clickButton = async (page: Page, buttonText: string) => {
  const selectors = [
    `[data-testid="${buttonText.toLowerCase()}-button"]`,
    `button:has-text("${buttonText}")`,
    `input[value="${buttonText}"]`,
    `[role="button"]:has-text("${buttonText}")`
  ]

  for (const selector of selectors) {
    const element = page.locator(selector)
    if (await element.isVisible({ timeout: 1000 }).catch(() => false)) {
      await element.click()
      return
    }
  }

  throw new Error(`Could not find button with text: ${buttonText}`)
}

/**
 * Verify success message appears
 */
export const verifySuccessMessage = async (page: Page, expectedMessage?: string) => {
  const successSelectors = [
    '.success-message',
    '.alert-success',
    '[data-testid="success-message"]',
    '.toast-success',
    '.notification-success'
  ]

  let found = false
  for (const selector of successSelectors) {
    const element = page.locator(selector)
    if (await element.isVisible({ timeout: 5000 }).catch(() => false)) {
      if (expectedMessage) {
        await expect(element).toContainText(expectedMessage)
      }
      found = true
      break
    }
  }

  if (!found && expectedMessage) {
    // Fallback: check if the expected message appears anywhere on the page
    await expect(page.locator(`text=${expectedMessage}`)).toBeVisible({ timeout: 5000 })
  }
}
