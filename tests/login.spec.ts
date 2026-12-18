import { test, expect } from '@playwright/test'

test('verify FD is able to login', async ({ page }) => {

    await page.goto('http://phoenix.techwithjatin.com/sign-in')
    await page.getByRole('textbox', { name: 'Username' }).clear()
    await page.getByRole('textbox', { name: 'Username' }).fill('iamfd')
    await page.getByRole('textbox', { name: 'Password' }).clear()
    await page.getByRole('textbox', { name: 'Password' }).fill('password')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(/frontdesk/)
})