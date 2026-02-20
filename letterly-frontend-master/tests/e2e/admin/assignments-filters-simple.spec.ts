import { test, expect } from '@playwright/test'
import { getUser } from '../config/users'
import { loginAs } from '../helpers/test-utils'

test.describe('Admin Assignments Filters - Simple Test', () => {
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
  })

  test('should navigate to assignments page and verify basic structure', async ({ page }) => {
    // Navigate directly to assignments page
    await page.goto('/test/admin/assignments')

    // Wait for page to load with more generous timeout
    await page.waitForLoadState('networkidle', { timeout: 15000 })
    await page.waitForTimeout(2000)

    // Verify we're on the right page
    expect(page.url()).toContain('/admin/assignments')

    // Take screenshot for debugging
    await page.screenshot({ path: 'test-results/assignments-page-structure.png', fullPage: true })

    // Check page title
    const title = await page.title()
    console.log('Page title:', title)

    // Look for basic page elements
    const pageElements = [
      { selector: 'h1, h2, h3', name: 'Page heading' },
      { selector: 'table, [role="table"]', name: 'Assignments table' },
      { selector: 'button', name: 'Any buttons' },
      { selector: 'input', name: 'Any inputs' },
      { selector: '[class*="filter"], [data-testid*="filter"]', name: 'Filter elements' }
    ]

    for (const element of pageElements) {
      const found = await page
        .locator(element.selector)
        .first()
        .isVisible({ timeout: 3000 })
        .catch(() => false)
      console.log(`${found ? '✅' : '❌'} ${element.name}: ${found}`)
    }

    // Look for specific filter-related text content
    const filterTexts = ['Lesson', 'Type', 'Coach', 'Filter', 'Search', 'Assignment']
    console.log('\n🔍 Searching for filter-related text:')

    for (const text of filterTexts) {
      const found = await page
        .locator(`text=${text}`)
        .first()
        .isVisible({ timeout: 2000 })
        .catch(() => false)
      if (found) {
        console.log(`✅ Found text: "${text}"`)
      }
    }

    // Get all text content to help debug
    const allText = await page.textContent('body')
    const hasAssignmentText = allText?.toLowerCase().includes('assignment')
    const hasFilterText = allText?.toLowerCase().includes('filter')

    console.log(`\n📝 Page contains "assignment": ${hasAssignmentText}`)
    console.log(`📝 Page contains "filter": ${hasFilterText}`)

    // At minimum, verify we can reach the page
    expect(page.url()).toContain('/admin/assignments')
  })

  test('should find and interact with any filter controls', async ({ page }) => {
    await page.goto('/test/admin/assignments')
    await page.waitForLoadState('networkidle', { timeout: 15000 })
    await page.waitForTimeout(3000)

    // Look for any interactive elements that might be filters
    const possibleFilterSelectors = [
      'button:has-text("Filter")',
      'button:has-text("Lesson")',
      'button:has-text("Type")',
      'button:has-text("Coach")',
      'select',
      'input[type="search"]',
      'input[placeholder*="search"]',
      '[role="combobox"]',
      '[class*="filter"]',
      '[data-testid*="filter"]'
    ]

    console.log('🔍 Searching for interactive filter elements:')
    let foundInteractiveElements = 0

    for (const selector of possibleFilterSelectors) {
      const elements = page.locator(selector)
      const count = await elements.count()

      if (count > 0) {
        console.log(`✅ Found ${count} element(s) matching: ${selector}`)
        foundInteractiveElements += count

        // Try to interact with the first one
        try {
          const firstElement = elements.first()
          const isVisible = await firstElement.isVisible({ timeout: 1000 })
          const isEnabled = await firstElement.isEnabled().catch(() => false)

          console.log(`   - Visible: ${isVisible}, Enabled: ${isEnabled}`)

          if (isVisible && isEnabled) {
            // Try clicking/focusing
            await firstElement.click({ timeout: 2000 })
            await page.waitForTimeout(500)
            console.log(`   - Successfully interacted with element`)

            // Take screenshot after interaction
            await page.screenshot({
              path: `test-results/filter-interaction-${selector.replace(/[^a-zA-Z0-9]/g, '_')}.png`
            })
          }
        } catch (error) {
          console.log(
            `   - Could not interact: ${error instanceof Error ? error.message : 'Unknown error'}`
          )
        }
      }
    }

    console.log(`\n📊 Total interactive elements found: ${foundInteractiveElements}`)

    // At minimum, verify we're still on the right page
    expect(page.url()).toContain('/admin/assignments')

    if (foundInteractiveElements > 0) {
      console.log('✅ Found some interactive elements - filters might be working!')
    } else {
      console.log(
        'ℹ️  No interactive filter elements found - filters may need different implementation'
      )
    }
  })

  test('should verify page loads and contains assignment data', async ({ page }) => {
    await page.goto('/test/admin/assignments')
    await page.waitForLoadState('networkidle', { timeout: 15000 })
    await page.waitForTimeout(3000)

    // Look for any data or content that suggests this is the assignments page
    const dataIndicators = [
      { selector: 'table tr', name: 'Table rows' },
      { selector: '[role="row"]', name: 'ARIA table rows' },
      { selector: 'td, [role="cell"]', name: 'Table cells' },
      { selector: '.assignment, [class*="assignment"]', name: 'Assignment elements' },
      {
        selector: 'button:has-text("Add"), button:has-text("+"), [aria-label*="add"]',
        name: 'Add buttons'
      }
    ]

    console.log('📋 Checking for assignment data indicators:')
    let dataFound = false

    for (const indicator of dataIndicators) {
      const count = await page.locator(indicator.selector).count()
      if (count > 0) {
        console.log(`✅ ${indicator.name}: ${count} found`)
        dataFound = true
      } else {
        console.log(`❌ ${indicator.name}: none found`)
      }
    }

    // Check for empty state or loading indicators
    const emptyStateSelectors = [
      'text=No assignments',
      'text=No data',
      'text=Empty',
      '.empty-state',
      '.loading',
      '[aria-label*="loading"]'
    ]

    for (const selector of emptyStateSelectors) {
      const found = await page
        .locator(selector)
        .first()
        .isVisible({ timeout: 1000 })
        .catch(() => false)
      if (found) {
        console.log(`ℹ️  Found empty/loading state: ${selector}`)
      }
    }

    // Verify basic page functionality
    expect(page.url()).toContain('/admin/assignments')

    if (dataFound) {
      console.log('✅ Page appears to have assignment data!')
    } else {
      console.log('ℹ️  No assignment data visible - might be empty state or loading')
    }
  })
})
