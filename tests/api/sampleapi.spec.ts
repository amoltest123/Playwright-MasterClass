import { test, expect } from '@playwright/test'

test('Verify if get Post API is working properly', async ({ request }) => {
    const startTime = Date.now()
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    const responseBody = await response.json()
    console.log(responseBody)
    expect(responseBody.userId).toBe(1)
    console.log('STATUS CODE: ', response.status())
    expect(response.status()).toBe(200)
    const endTime = Date.now()
    const totalTime = endTime - startTime
    console.log('Total Time: ', totalTime)
    expect(totalTime).toBeLessThan(500)

})

test('Verify if create post API is working', async ({ request }) => {
    const startTime = Date.now()
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'SDET Master Class',
            body: 'Playwright Testing',
            userId: 1,
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
    const endTime = Date.now()
    const totalTime = endTime - startTime
    const responseBody = await response.json()
    console.log('STATUS CODE: ', response.status())
    console.log('Response Body', responseBody)
    console.log('Response Time', totalTime)
    expect(response.status()).toBe(201)
    expect(responseBody.title).toEqual('SDET Master Class')
    expect(responseBody.body).toEqual('Playwright Testing')
    expect(responseBody.userId).toBe(1)
    expect(totalTime).toBeLessThan(500)
})


test('Verify if the update post api is working', async ({ request }) => {
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            title: 'SDET Master Class',
            body: 'Playwright Testing',
            userId: 1
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8'
        }
    })
    console.log(await response.json())
    console.log('STATUS', response.status())
})


test('Verify if delete post api is working', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1')

    console.log(await response.json())
    console.log('STATUS', response.status())
})
