import { test, expect } from '@playwright/test'

test('debug login page', async ({ page }) => {
  console.log('Navigating to /test/login...')
  await page.goto('/test/login')

  console.log('Taking screenshot...')
  await page.screenshot({ path: 'debug-login-page.png', fullPage: true })

  console.log('Getting page title...')
  const title = await page.title()
  console.log('Page title:', title)

  console.log('Getting page HTML...')
  const html = await page.content()
  console.log('Page HTML length:', html.length)

  console.log('Looking for input elements...')
  const inputs = await page.locator('input').all()
  console.log('Found', inputs.length, 'input elements')

  for (let i = 0; i < inputs.length; i++) {
    const input = inputs[i]
    const type = await input.getAttribute('type')
    const name = await input.getAttribute('name')
    const id = await input.getAttribute('id')
    const testId = await input.getAttribute('data-testid')
    const placeholder = await input.getAttribute('placeholder')
    console.log(
      `Input ${i + 1}: type="${type}", name="${name}", id="${id}", data-testid="${testId}", placeholder="${placeholder}"`
    )
  }

  console.log('Looking for form elements...')
  const forms = await page.locator('form').all()
  console.log('Found', forms.length, 'form elements')

  console.log('Looking for buttons...')
  const buttons = await page.locator('button').all()
  console.log('Found', buttons.length, 'button elements')

  for (let i = 0; i < buttons.length; i++) {
    const button = buttons[i]
    const type = await button.getAttribute('type')
    const text = await button.textContent()
    const testId = await button.getAttribute('data-testid')
    console.log(`Button ${i + 1}: type="${type}", text="${text}", data-testid="${testId}"`)
  }
})
