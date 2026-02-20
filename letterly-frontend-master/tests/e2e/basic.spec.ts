import { test, expect } from '@playwright/test'

test.describe('Basic Playwright Setup Test', () => {
  test('should load the application', async ({ page }) => {
    await page.goto('/')

    // Wait for the page to load
    await page.waitForLoadState('networkidle')

    // Basic check that the page loaded
    expect(page.url()).toContain('localhost:3000')

    // Check for any basic page elements
    const body = page.locator('body')
    await expect(body).toBeVisible()
  })

  test('should navigate to login page', async ({ page }) => {
    await page.goto('/login')

    // Wait for the page to load
    await page.waitForLoadState('networkidle')

    // Check that we're on the login page
    expect(page.url()).toContain('/login')
  })
})
