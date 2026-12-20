import { test, expect } from '@playwright/test'
import { getJSONData } from '../../src/utils/read_json_util'

const users = getJSONData('src/data/users.json')

for (const user of users) {

    test(`verify ${user.role} is able to login`, async ({ page }) => {

        await page.goto('http://phoenix.techwithjatin.com/sign-in')
        await page.getByRole('textbox', { name: 'Username' }).clear()
        await page.getByRole('textbox', { name: 'Username' }).fill(user.username)
        await page.getByRole('textbox', { name: 'Password' }).clear()
        await page.getByRole('textbox', { name: 'Password' }).fill('password')
        await page.getByRole('button', { name: 'Sign in' }).click()
        await expect(page).toHaveURL(new RegExp(user.url))
    })

}