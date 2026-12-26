import Ajv from "ajv";
import loginResponseSchema from "./login-response.schema.json";

const ajv = new Ajv();
const validateSchema = ajv.compile(loginResponseSchema);

const responseBody =
    { "message": "Success",
     "data": { 
        "token": 1234 } }


const result = validateSchema(responseBody);

console.log("Validation Result:", result);
console.log("Validation Errors:", validateSchema.errors);
console.log(ajv.errorsText(validateSchema.errors));