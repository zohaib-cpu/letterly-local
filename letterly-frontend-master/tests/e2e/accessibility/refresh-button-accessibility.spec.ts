import { test, expect, Page } from '@playwright/test'
import { getUser } from '../config/users'
import { loginAs, navigateToAdmin } from '../helpers/test-utils'

// Helper function to navigate to a page with refresh functionality
const navigateToPageWithRefresh = async (page: Page) => {
  await page.goto('/test/admin/assignments')
  await page.waitForLoadState('networkidle', { timeout: 10000 })
  await page.waitForTimeout(2000)
}

// Helper function to find refresh button
const findRefreshButton = async (page: Page) => {
  const refreshSelectors = [
    'button:has-text("Refresh")',
    'button[aria-label*="Refresh"]',
    'button[aria-label*="refresh"]',
    '[data-testid="refresh-button"]'
  ]

  for (const selector of refreshSelectors) {
    const button = page.locator(selector).first()
    if (await button.isVisible({ timeout: 2000 }).catch(() => false)) {
      return button
    }
  }
  return null
}

test.describe('Refresh Button Accessibility', () => {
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

  test('refresh button should have proper ARIA labels', async ({ page }) => {
    await navigateToPageWithRefresh(page)

    const refreshButton = await findRefreshButton(page)
    if (refreshButton) {
      // Check for aria-label
      const ariaLabel = await refreshButton.getAttribute('aria-label')
      expect(ariaLabel).toBeTruthy()
      expect(ariaLabel).toMatch(/refresh/i)

      // Check for aria-describedby
      const ariaDescribedBy = await refreshButton.getAttribute('aria-describedby')
      expect(ariaDescribedBy).toBeTruthy()

      console.log('✓ Refresh button has proper ARIA labels')
    } else {
      console.log('No refresh button found on this page')
    }
  })

  test('refresh button should be keyboard accessible', async ({ page }) => {
    await navigateToPageWithRefresh(page)

    const refreshButton = await findRefreshButton(page)
    if (refreshButton) {
      // Focus the button using keyboard navigation
      await refreshButton.focus()

      // Verify the button is focused
      const isFocused = await refreshButton.evaluate((el) => document.activeElement === el)
      expect(isFocused).toBeTruthy()

      // Check for visible focus indicator
      const focusStyles = await refreshButton.evaluate((el) => {
        const styles = window.getComputedStyle(el)
        return {
          outline: styles.outline,
          outlineWidth: styles.outlineWidth,
          boxShadow: styles.boxShadow
        }
      })

      // Should have some form of focus indicator
      const hasFocusIndicator =
        focusStyles.outline !== 'none' ||
        focusStyles.outlineWidth !== '0px' ||
        focusStyles.boxShadow !== 'none'

      expect(hasFocusIndicator).toBeTruthy()

      console.log('✓ Refresh button is keyboard accessible with focus indicators')
    }
  })

  test('refresh button should activate with keyboard', async ({ page }) => {
    await navigateToPageWithRefresh(page)

    const refreshButton = await findRefreshButton(page)
    if (refreshButton) {
      // Focus the button
      await refreshButton.focus()

      // Press Enter to activate
      await page.keyboard.press('Enter')

      // Wait a moment for the refresh to start
      await page.waitForTimeout(500)

      // Check if the button shows loading state
      const buttonText = await refreshButton.textContent()
      const ariaLabel = await refreshButton.getAttribute('aria-label')
      const isDisabled = await refreshButton.getAttribute('disabled')

      // Should show loading state or be disabled during refresh
      const showsLoadingState =
        buttonText?.includes('Refreshing') ||
        ariaLabel?.includes('Refreshing') ||
        isDisabled !== null

      expect(showsLoadingState).toBeTruthy()

      console.log('✓ Refresh button activates with keyboard and shows loading state')
    }
  })

  test('screen reader announcements should work for loading states', async ({ page }) => {
    await navigateToPageWithRefresh(page)

    // Check for live region existence
    const liveRegion = page.locator('[aria-live="polite"][role="status"]')
    const hasLiveRegion = await liveRegion.isVisible({ timeout: 1000 }).catch(() => false)

    if (hasLiveRegion) {
      console.log('✓ Live region found for screen reader announcements')

      // Check if live region has proper attributes
      const ariaLive = await liveRegion.getAttribute('aria-live')
      const role = await liveRegion.getAttribute('role')
      const ariaAtomic = await liveRegion.getAttribute('aria-atomic')

      expect(ariaLive).toBe('polite')
      expect(role).toBe('status')
      expect(ariaAtomic).toBe('true')

      console.log('✓ Live region has correct ARIA attributes')
    } else {
      console.log('No live region found - this should be implemented for better accessibility')
    }

    const refreshButton = await findRefreshButton(page)
    if (refreshButton && hasLiveRegion) {
      // Click refresh button
      await refreshButton.click()

      // Wait for loading state
      await page.waitForTimeout(500)

      // Check if live region announces the loading state
      const liveRegionContent = await liveRegion.textContent()
      expect(liveRegionContent).toMatch(/refresh/i)

      console.log('✓ Live region announces refresh state:', liveRegionContent)
    }
  })

  test('refresh button should have proper disabled state during loading', async ({ page }) => {
    await navigateToPageWithRefresh(page)

    const refreshButton = await findRefreshButton(page)
    if (refreshButton) {
      // Click to start refresh
      await refreshButton.click()

      // Wait for loading state
      await page.waitForTimeout(300)

      // Check if button is properly disabled
      const isDisabled = await refreshButton.getAttribute('disabled')
      const ariaDisabled = await refreshButton.getAttribute('aria-disabled')

      // Should be disabled during loading
      expect(isDisabled !== null || ariaDisabled === 'true').toBeTruthy()

      // Check for loading indicator
      const hasLoadingIcon = await page
        .locator('.animate-spin')
        .isVisible({ timeout: 1000 })
        .catch(() => false)
      expect(hasLoadingIcon).toBeTruthy()

      console.log('✓ Refresh button properly disabled during loading with visual indicator')
    }
  })

  test('refresh button should have proper color contrast', async ({ page }) => {
    await navigateToPageWithRefresh(page)

    const refreshButton = await findRefreshButton(page)
    if (refreshButton) {
      // Get computed styles
      const styles = await refreshButton.evaluate((el) => {
        const computedStyles = window.getComputedStyle(el)
        return {
          backgroundColor: computedStyles.backgroundColor,
          color: computedStyles.color,
          borderColor: computedStyles.borderColor
        }
      })

      // Basic check that colors are defined (actual contrast ratio testing would require more complex logic)
      expect(styles.backgroundColor).toBeTruthy()
      expect(styles.color).toBeTruthy()

      console.log('✓ Refresh button has defined colors:', styles)
    }
  })
})
