import { test, expect } from '@playwright/test'

const users = [{ Role: 'FD', Username: 'iamfd', url: /frontdesk\/dashboard/ },
{ Role: 'SUP', Username: 'iamsup', url: /supervisor\/dashboard/ },
{ Role: 'ENG', Username: 'iameng', url: /engineer\/dashboard/ },
{ Role: 'QC', Username: 'iamqc', url: /qc\/dashboard/ }]


for (let user of users) {

    test(`verify ${user.Role} is able to login`, async ({ page }) => {

        await page.goto('http://phoenix.techwithjatin.com/sign-in')
        await page.getByRole('textbox', { name: 'Username' }).clear()
        await page.getByRole('textbox', { name: 'Username' }).fill(user.Username)
        await page.getByRole('textbox', { name: 'Password' }).clear()
        await page.getByRole('textbox', { name: 'Password' }).fill('password')
        await page.getByRole('button', { name: 'Sign in' }).click()
        await expect(page).toHaveURL(user.url)
    })

}