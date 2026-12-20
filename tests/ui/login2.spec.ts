import { test, Page, Locator, chromium } from '@playwright/test'


test('verify user is able to login', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.getByRole('textbox', { name: 'Username' }).clear()
    await page.getByRole('textbox', { name: 'Username' }).fill('student')
})



