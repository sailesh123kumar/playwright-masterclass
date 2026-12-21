import { test, expect } from '@playwright/test';
import users from '../../src/data/users.json';

for (const user of users) {
    console.log(`Running test for ${user.role}`);

    test(`Verify user can able to login with valid credentials for ${user.role}`, async ({ request }) => {


        const startTime = Date.now();  //Time in Milliseconds

        const response = await request.post('v1/login',
            {
                data: {
                    username: user.username,
                    password: user.password
                },
                headers: {
                    'Content-Type': 'application/json'
                }
            })

        const endTime = Date.now();  //Time in Milliseconds
        const responseTime = endTime - startTime;  //Response Time in Milliseconds  

        console.log(`Response Time: ${responseTime} ms`);
        console.log(`Status Code: ${response.status()}`);
        const responseBody = await response.json();
        console.log(`Response Body: ${JSON.stringify(responseBody)}`);

    })


}