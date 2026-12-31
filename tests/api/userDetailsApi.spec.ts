import { test, expect } from '@playwright/test';
import { validateSchema } from '../../src/utils/schema_util';
import userDetailsSchema from '../../src/schemas/userDetails-response.schema.json';



test('Verify user details API response', async ({ request }) => {


    const loginResponse = await request.post('v1/login', {
        data: {
            username: 'iamfd',
            password: 'password'
        },
        headers: {
            'Content-Type': 'application/json'
        }
    })

    const loginResponseBody = await loginResponse.json();

    const token = loginResponseBody.data.token;  // Assuming the token is in the response body


    const startTime = Date.now();  //Time in Milliseconds
    const userDetailsResponse = await request.get('v1/userdetails', {
        headers: {
            Authorization: `${token}`
        }
    })

    const endTime = Date.now();  //Time in Milliseconds
    console.log(`Status Code: ${userDetailsResponse.status()}`);

    expect(userDetailsResponse.status()).toBe(200);  //Assertion for Status Code

    const userDetailsResponseBody = await userDetailsResponse.json();
    console.log(`Response Body: ${JSON.stringify(userDetailsResponseBody)}`);
    console.log(`Response Time: ${endTime - startTime} ms`);

    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThan(1000);  //Assertion for Response Time

    expect(userDetailsResponseBody.message).toBe('Success');  //Assertion for Response Message

    expect(userDetailsResponseBody.data).toHaveProperty('first_name');  //Assertion for userId property
    expect(userDetailsResponseBody.data).toHaveProperty('last_name');  //Assertion for userId property
    expect(userDetailsResponseBody.data).toHaveProperty('login_id');  //Assertion for userId property
    expect(userDetailsResponseBody.data).toHaveProperty('mobile_number');  //Assertion for userId property
    expect(userDetailsResponseBody.data).toHaveProperty('email_id');  //Assertion for userId property
    expect(userDetailsResponseBody).toHaveProperty('data.id',4);  //Assertion for userId property
    expect(userDetailsResponseBody).toHaveProperty('data.role_name','FrontDesk');  //Assertion for userId property

    const validationResult = validateSchema(userDetailsResponseBody, userDetailsSchema);
    expect(validationResult.result, validationResult.errors).toBe(true);  //Assertion for Schema Validation
})

