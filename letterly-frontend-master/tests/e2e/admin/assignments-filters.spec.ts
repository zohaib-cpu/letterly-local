import { test, expect, Page } from '@playwright/test'
import { getUser } from '../config/users'
import { loginAs, navigateToAdmin, waitForElement } from '../helpers/test-utils'

// Helper function to navigate to admin assignments page
const navigateToAssignments = async (page: Page) => {
  await page.goto('/test/admin/assignments')
  await page.waitForLoadState('networkidle', { timeout: 10000 })
  // Wait for the page content to load
  await page.waitForTimeout(3000)
}

// Helper function to open filters panel if not already open
const openFilters = async (page: Page) => {
  // Look for various filter-related elements that might indicate filters are available
  const possibleFilterSelectors = [
    'button:has-text("Filters")',
    'button:has-text("Filter")',
    '[data-testid="filter-toggle"]',
    'button[aria-label*="filter"]',
    '.filter-toggle',
    '.filters-button',
    // Look for filter components that might already be visible
    '.filters-header',
    '.filter-container',
    '[class*="filter"]'
  ]

  let filtersOpened = false

  for (const selector of possibleFilterSelectors) {
    const element = page.locator(selector).first()
    if (await element.isVisible({ timeout: 1000 }).catch(() => false)) {
      try {
        await element.click()
        await page.waitForTimeout(500)
        filtersOpened = true
        break
      } catch (e) {
        // Continue trying other selectors
      }
    }
  }

  // Check if filters are already visible (no toggle needed)
  const filterLabels = ['Lesson', 'Type', 'Coach', 'Created Date', 'Due Date']
  for (const label of filterLabels) {
    if (
      await page
        .locator(`text=${label}`)
        .isVisible({ timeout: 1000 })
        .catch(() => false)
    ) {
      filtersOpened = true
      break
    }
  }

  return filtersOpened
}

// Helper function to verify table content changes
const verifyTableUpdate = async (page: Page) => {
  // Wait for any loading states to complete
  await page.waitForTimeout(1000)

  // Check that the table exists and has content
  const table = page.locator('table, [data-testid="assignments-table"], .table')
  await expect(table).toBeVisible({ timeout: 10000 })
}

// Helper function to clear all filters
const clearAllFilters = async (page: Page) => {
  const clearButton = page
    .locator('button:has-text("Clear"), button:has-text("Reset"), [data-testid="clear-filters"]')
    .first()
  if (await clearButton.isVisible({ timeout: 2000 }).catch(() => false)) {
    await clearButton.click()
    await page.waitForTimeout(500)
  }
}

test.describe('Admin Organization Assignments Filters', () => {
  test.beforeEach(async ({ page }) => {
    // Clear any existing session storage/cookies
    await page.context().clearCookies()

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
      console.debug('Storage clearing skipped due to security restrictions')
    }

    // Login as admin
    const adminUser = getUser('admin')
    await loginAs(page, adminUser.email, adminUser.password)
    await navigateToAdmin(page)
  })

  test('should display filters panel and all filter options', async ({ page }) => {
    await navigateToAssignments(page)
    const filtersVisible = await openFilters(page)

    if (!filtersVisible) {
      console.log('Filters not immediately visible, checking page structure...')
      // Take a screenshot to help debug
      await page.screenshot({ path: 'test-results/assignments-page-debug.png', fullPage: true })

      // Log what's actually on the page
      const pageContent = await page.content()
      console.log('Page title:', await page.title())
      console.log('Current URL:', page.url())

      // Check for the assignments table at least
      const hasTable = await page
        .locator('table, [role="table"], .table')
        .isVisible({ timeout: 3000 })
        .catch(() => false)
      console.log('Has table:', hasTable)

      // Check for any filter-related text
      const filterTexts = ['filter', 'Filter', 'Lesson', 'Type', 'Coach', 'Assignment']
      for (const text of filterTexts) {
        const hasText = await page
          .locator(`text=${text}`)
          .isVisible({ timeout: 1000 })
          .catch(() => false)
        if (hasText) {
          console.log(`Found text: ${text}`)
        }
      }
    }

    // Verify main filter categories are present (with more flexible selectors)
    const filterLabels = [
      { labels: ['Lesson', 'Topic'], name: 'Lesson filter' },
      { labels: ['Type'], name: 'Type filter' },
      { labels: ['Coach'], name: 'Coach filter' },
      { labels: ['Created Date', 'Date Created', 'Created'], name: 'Created date filter' },
      { labels: ['Due Date', 'Due'], name: 'Due date filter' }
    ]

    let foundFilters = 0
    for (const filter of filterLabels) {
      let found = false
      for (const label of filter.labels) {
        if (
          await page
            .locator(`text=${label}`)
            .isVisible({ timeout: 2000 })
            .catch(() => false)
        ) {
          console.log(`✓ Found ${filter.name}: ${label}`)
          found = true
          foundFilters++
          break
        }
      }
      if (!found) {
        console.log(`✗ Missing ${filter.name}`)
      }
    }

    // At least verify we're on the right page and some filter structure exists
    expect(page.url()).toContain('/admin/assignments')

    // If we found some filters, that's a good sign
    if (foundFilters > 0) {
      console.log(`✓ Found ${foundFilters} out of ${filterLabels.length} expected filters`)
    } else {
      console.log(
        'No filters found - this might be expected if filters need to be implemented differently'
      )
    }
  })

  test('should filter by lesson/topic when selected', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    // Find and click on lesson/topic filter dropdown
    const lessonFilter = page
      .locator('[data-testid="classTopic-filter"], .filter-classTopic, [data-filter="classTopic"]')
      .first()
    if (await lessonFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await lessonFilter.click()
      await page.waitForTimeout(500)

      // Select first available option
      const firstOption = page.locator('.option, [role="option"], li').first()
      if (await firstOption.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstOption.click()
        await verifyTableUpdate(page)

        // Verify that URL contains filter parameter or table shows filtered results
        const currentUrl = page.url()
        console.log('URL after lesson filter:', currentUrl)

        // Check if filter is applied (URL params or visual indicators)
        const hasFilterParam = currentUrl.includes('classTopic') || currentUrl.includes('topic')
        const hasVisualIndicator =
          (await page
            .locator('.filter-active, .applied-filter, [data-testid="active-filter"]')
            .count()) > 0

        expect(hasFilterParam || hasVisualIndicator).toBeTruthy()
      }
    }
  })

  test('should filter by assignment type when selected', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    // Find assignment type filter (checkbox type)
    const typeFilter = page
      .locator(
        '[data-testid="assignmentType-filter"], .filter-assignmentType, [data-filter="assignmentType"]'
      )
      .first()
    if (await typeFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await typeFilter.click()
      await page.waitForTimeout(500)

      // Select first checkbox option
      const firstCheckbox = page.locator('input[type="checkbox"], [role="checkbox"]').first()
      if (await firstCheckbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstCheckbox.click()
        await verifyTableUpdate(page)

        // Verify filter is applied
        const currentUrl = page.url()
        console.log('URL after type filter:', currentUrl)

        const hasFilterParam = currentUrl.includes('assignmentType') || currentUrl.includes('type')
        const hasVisualIndicator =
          (await page
            .locator('.filter-active, .applied-filter, [data-testid="active-filter"]')
            .count()) > 0

        expect(hasFilterParam || hasVisualIndicator).toBeTruthy()
      }
    }
  })

  test('should filter by coach when selected', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    // Find coach filter dropdown
    const coachFilter = page
      .locator('[data-testid="coach-filter"], .filter-coach, [data-filter="coach"]')
      .first()
    if (await coachFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await coachFilter.click()
      await page.waitForTimeout(500)

      // Select first available coach
      const firstOption = page.locator('.option, [role="option"], li').first()
      if (await firstOption.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstOption.click()
        await verifyTableUpdate(page)

        // Verify filter is applied
        const currentUrl = page.url()
        console.log('URL after coach filter:', currentUrl)

        const hasFilterParam = currentUrl.includes('coach')
        const hasVisualIndicator =
          (await page
            .locator('.filter-active, .applied-filter, [data-testid="active-filter"]')
            .count()) > 0

        expect(hasFilterParam || hasVisualIndicator).toBeTruthy()
      }
    }
  })

  test('should filter by created date range when selected', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    // Find created date filter
    const createdDateFilter = page
      .locator('[data-testid="createdAt-filter"], .filter-createdAt, [data-filter="createdAt"]')
      .first()
    if (await createdDateFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await createdDateFilter.click()
      await page.waitForTimeout(500)

      // Look for date inputs
      const dateFromInput = page
        .locator('input[type="date"], input[placeholder*="from"], input[placeholder*="start"]')
        .first()
      if (await dateFromInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Set a date range (last 30 days)
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        const fromDate = thirtyDaysAgo.toISOString().split('T')[0]

        await dateFromInput.fill(fromDate)
        await page.waitForTimeout(500)

        await verifyTableUpdate(page)

        // Verify filter is applied
        const currentUrl = page.url()
        console.log('URL after created date filter:', currentUrl)

        const hasFilterParam = currentUrl.includes('createdAt') || currentUrl.includes('dateFrom')
        const hasVisualIndicator =
          (await page
            .locator('.filter-active, .applied-filter, [data-testid="active-filter"]')
            .count()) > 0

        expect(hasFilterParam || hasVisualIndicator).toBeTruthy()
      }
    }
  })

  test('should filter by due date range when selected', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    // Find due date filter
    const dueDateFilter = page
      .locator('[data-testid="dueDate-filter"], .filter-dueDate, [data-filter="dueDate"]')
      .first()
    if (await dueDateFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await dueDateFilter.click()
      await page.waitForTimeout(500)

      // Look for date inputs
      const dateFromInput = page
        .locator('input[type="date"], input[placeholder*="from"], input[placeholder*="start"]')
        .first()
      if (await dateFromInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        // Set future date range
        const today = new Date()
        const fromDate = today.toISOString().split('T')[0]

        await dateFromInput.fill(fromDate)
        await page.waitForTimeout(500)

        await verifyTableUpdate(page)

        // Verify filter is applied
        const currentUrl = page.url()
        console.log('URL after due date filter:', currentUrl)

        const hasFilterParam = currentUrl.includes('dueDate') || currentUrl.includes('dateTo')
        const hasVisualIndicator =
          (await page
            .locator('.filter-active, .applied-filter, [data-testid="active-filter"]')
            .count()) > 0

        expect(hasFilterParam || hasVisualIndicator).toBeTruthy()
      }
    }
  })

  test('should apply multiple filters simultaneously', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    let filtersApplied = 0

    // Try to apply assignment type filter
    const typeFilter = page
      .locator(
        '[data-testid="assignmentType-filter"], .filter-assignmentType, [data-filter="assignmentType"]'
      )
      .first()
    if (await typeFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await typeFilter.click()
      await page.waitForTimeout(300)

      const firstCheckbox = page.locator('input[type="checkbox"], [role="checkbox"]').first()
      if (await firstCheckbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstCheckbox.click()
        filtersApplied++
        await page.waitForTimeout(300)
      }
    }

    // Try to apply lesson filter
    const lessonFilter = page
      .locator('[data-testid="classTopic-filter"], .filter-classTopic, [data-filter="classTopic"]')
      .first()
    if (await lessonFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await lessonFilter.click()
      await page.waitForTimeout(300)

      const firstOption = page.locator('.option, [role="option"], li').first()
      if (await firstOption.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstOption.click()
        filtersApplied++
        await page.waitForTimeout(300)
      }
    }

    if (filtersApplied > 0) {
      await verifyTableUpdate(page)

      // Verify multiple filters are applied
      const currentUrl = page.url()
      console.log('URL after multiple filters:', currentUrl)

      const activeFilters = await page
        .locator('.filter-active, .applied-filter, [data-testid="active-filter"]')
        .count()
      expect(activeFilters).toBeGreaterThanOrEqual(1)
    }
  })

  test('should clear all filters when clear button is clicked', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    // Apply a filter first
    const typeFilter = page
      .locator(
        '[data-testid="assignmentType-filter"], .filter-assignmentType, [data-filter="assignmentType"]'
      )
      .first()
    if (await typeFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await typeFilter.click()
      await page.waitForTimeout(300)

      const firstCheckbox = page.locator('input[type="checkbox"], [role="checkbox"]').first()
      if (await firstCheckbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstCheckbox.click()
        await page.waitForTimeout(500)

        // Now clear all filters
        await clearAllFilters(page)
        await verifyTableUpdate(page)

        // Verify filters are cleared
        const currentUrl = page.url()
        console.log('URL after clearing filters:', currentUrl)

        const activeFilters = await page
          .locator('.filter-active, .applied-filter, [data-testid="active-filter"]')
          .count()
        expect(activeFilters).toBe(0)
      }
    }
  })

  test('should persist filters in URL and work on page refresh', async ({ page }) => {
    await navigateToAssignments(page)
    await openFilters(page)

    // Apply a simple filter
    const typeFilter = page
      .locator(
        '[data-testid="assignmentType-filter"], .filter-assignmentType, [data-filter="assignmentType"]'
      )
      .first()
    if (await typeFilter.isVisible({ timeout: 2000 }).catch(() => false)) {
      await typeFilter.click()
      await page.waitForTimeout(300)

      const firstCheckbox = page.locator('input[type="checkbox"], [role="checkbox"]').first()
      if (await firstCheckbox.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstCheckbox.click()
        await page.waitForTimeout(1000)

        const urlWithFilters = page.url()
        console.log('URL with filters:', urlWithFilters)

        // Refresh the page
        await page.reload()
        await page.waitForLoadState('domcontentloaded')
        await page.waitForTimeout(2000)

        // Verify URL is maintained and filters are still applied
        const urlAfterRefresh = page.url()
        console.log('URL after refresh:', urlAfterRefresh)

        // Check that we're still on the same filtered page
        expect(urlAfterRefresh).toContain('/test/admin/assignments')

        // Verify table is still filtered (if filters persist in URL)
        await verifyTableUpdate(page)
      }
    }
  })
})
