import { test, expect } from '@playwright/test'

test('Verify login API is working properly', async ({ request }) => {
    const startTime = Date.now()
    const response = await request.post('http://64.227.160.186:9000/v1/login', { data: { username: "iamfd", password: "password" }, headers: { 'Content-Type': 'application/json' } })
    const endTime = Date.now()
    const responseTime = endTime - startTime
    const responseBody = await response.json()
    console.log(responseBody)

    console.log('Response Time', responseTime)
    expect(responseTime).toBeLessThan(500)
    expect(response.status()).toBe(200)
    expect(responseBody.data.token).toBeTruthy()
})
