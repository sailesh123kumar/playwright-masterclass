import { test, expect } from '@playwright/test';

test('verify get - (post/1) API request and response works properly', async ({ request }) => {

    const startTime = Date.now();  //Time in Milliseconds
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const endTime = Date.now();  //Time in Milliseconds

    const responseBody = await response.json();
    console.log(responseBody);
    console.log("Status Code:", response.status());
    const responseTime = endTime - startTime;


    expect(responseBody.userId).toBe(1);
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('id');
    expect(response.status()).toBe(200);

    console.log("Response Time:", responseTime);

    expect(responseTime).toBeLessThan(1000); // Assert that response time is less than 2 seconds

});

test('Verify user can create POST request and response works properly', async ({ request }) => {

    const startTime = Date.now();  //Time in Milliseconds   

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'QA Mastery',
            body: 'Playwright API Testing',
            userId: 1
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });

    const endTime = Date.now();  //Time in Milliseconds
    const responseBody = await response.json();
    console.log(responseBody);
    console.log("Status Code:", response.status());
    const responseTime = endTime - startTime;
    console.log("Response Time:", responseTime);

});


test('Verify user can updates PUT request and response works properly', async ({ request }) => {

    const startTime = Date.now();  //Time in Milliseconds   

    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            title: 'QA Sailesh Mastery',
            body: 'Playwright API Testing',
            userId: 1
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });

    const endTime = Date.now();  //Time in Milliseconds
    const responseBody = await response.json();
    console.log(responseBody);
    console.log("Status Code:", response.status());
    const responseTime = endTime - startTime;
    console.log("Response Time:", responseTime);

});

test('Verify user can delete DELETE request and response works properly', async ({ request }) => {

    const startTime = Date.now();  //Time in Milliseconds   


    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1', {
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });


    const endTime = Date.now();  //Time in Milliseconds
    const responseBody = await response.json();
    console.log(responseBody);
    console.log("Status Code:", response.status());
    const responseTime = endTime - startTime;
    console.log("Response Time:", responseTime);

});
