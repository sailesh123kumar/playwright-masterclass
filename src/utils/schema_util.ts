import {Ajv} from "ajv";

const ajv = new Ajv();

export function validateSchema(responseBody: object, schema: object): { result: boolean, errors: string
 } {
    const validate = ajv.compile(schema);
    const validateResult = validate(responseBody);

    const data = {
        result: validateResult,
        errors: ajv.errorsText(validate.errors)
    };
    return data;
}