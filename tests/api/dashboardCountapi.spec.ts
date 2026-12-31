import {test, expect} from '@playwright/test';
import { validateSchema } from '../../src/utils/schema_util';
import dashboardCountSchema from '../../src/schemas/dashboardCount-response.schema.json'; 


test('Verify dashboard count API response', async ({ request }) => {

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
    
   const dashboardCountResponse = await request.get('v1/dashboard/count', {
        headers: {
            Authorization: `${token}`
        }
    })

    const endTime = Date.now();  //Time in Milliseconds
    console.log(`Status Code: ${dashboardCountResponse.status()}`);
    console.log(`Response Time: ${endTime - startTime} ms`);

    expect(dashboardCountResponse.status()).toBe(200);  //Assertion for Status Code

    const dashboardCountResponseBody = await dashboardCountResponse.json();
    console.log(`Response Body: ${JSON.stringify(dashboardCountResponseBody)}`);

    const isSchemaValid = validateSchema(dashboardCountResponseBody, dashboardCountSchema);
    expect(isSchemaValid.result, `Response does not match the expected schema ${isSchemaValid.errors}`).toBe(true);

    expect(Array.isArray(dashboardCountResponseBody.data)).toBe(true);  //Assertion for data property being an array

    for(const item of dashboardCountResponseBody.data) {
        expect(item).toHaveProperty('count');
        expect(item).toHaveProperty('key');
        expect(item).toHaveProperty('label');
    }

    const expectedLabelArray = ['Pending for delivery','Created today','Pending for FST assignment']   
    const expectedKeyArray = ['pending_for_delivery','created_today','pending_fst_assignment']
   
    for(let i = 0; i < dashboardCountResponseBody.data.length; i++) {
        expect(dashboardCountResponseBody.data[i].label).toBe(expectedLabelArray[i]);
        expect(dashboardCountResponseBody.data[i].key).toBe(expectedKeyArray[i]);
        expect(dashboardCountResponseBody.data[i].count).toBeGreaterThanOrEqual(0);  //Assertion for count property being a non-negative number
    }

})