import { test, expect } from '@playwright/test';
import { validateSchema } from '../../src/utils/schema_util';
import masterApiScheme from '../../src/schemas/masterapi-response.schema.json';


test('Verify master API response', async ({ request }) => {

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

    const masterApiResponse = await request.post('v1/master', {

        headers: {
            Authorization: `${token}`,
            'Content-Type': 'application/json'
        }
    })

    const endTime = Date.now();  //Time in Milliseconds
    console.log(`Status Code: ${masterApiResponse.status()}`);
    console.log(`Response Time: ${endTime - startTime} ms`);

    expect(masterApiResponse.status()).toBe(200);  //Assertion for Status Code

    const masterApiResponseBody = await masterApiResponse.json();
    console.log(`Response Body: ${JSON.stringify(masterApiResponseBody)}`);


    const isSchemaValid = validateSchema(masterApiResponseBody, masterApiScheme);
    expect(isSchemaValid.result, `Response does not match the expected schema ${isSchemaValid.errors}`).toBe(true);

    expect(masterApiResponseBody.data.mst_oem.length).toBe(2);  //Assertion for mst_oem array length    
    expect(masterApiResponseBody.data.mst_oem[0]).toHaveProperty('id');  //Assertion for mst_oem[0].id property  
    expect(masterApiResponseBody.data.mst_oem[0]).toHaveProperty('name');  //Assertion for mst_oem[0].name property
    expect(masterApiResponseBody.data.mst_oem[0]).toHaveProperty('code');  //Assertion for mst_oem[1].id property
    expect(masterApiResponseBody.data.mst_oem[0]).toHaveProperty('is_active');  //Assertion for mst_oem[1].name property
    expect(masterApiResponseBody.data.mst_oem[0]).toHaveProperty('created_at');  //Assertion for mst_oem[1].name property
    expect(masterApiResponseBody.data.mst_oem[0]).toHaveProperty('modified_at');  //Assertion for mst_oem[1].name property



})
