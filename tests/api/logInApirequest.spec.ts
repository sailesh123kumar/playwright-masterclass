import { test, expect } from '@playwright/test';
import { validateSchema } from '../../src/utils/schema_util';
import loginResponseSchema from '../../src/schemas/login-response.schema.json';

test('Verify user can able to login with valid credentials', async ({ request }) => {


    const startTime = Date.now();  //Time in Milliseconds

    const response = await request.post('v1/login', {
        data: {
            username: 'iamfd',
            password: 'password'
        },
        headers: {
            'Content-Type': 'application/json'
        }
    })

    const endTime = Date.now();  //Time in Milliseconds
    const responseTime = endTime - startTime;  //Response Time in Milliseconds  

    console.log(`Response Time: ${responseTime} ms`);
    console.log(`Status Code: ${response.status()}`);

    expect(response.status()).toBe(200);  //Assertion for Status Code

    const responseBody = await response.json();
    console.log(`Response Body: ${JSON.stringify(responseBody)}`);

    // Validate the response against the schema
    const validationResult = validateSchema(responseBody, loginResponseSchema);
    console.log('Validation Result:', validationResult);

    expect(validationResult.result, validationResult.errors).toBe(true);
})