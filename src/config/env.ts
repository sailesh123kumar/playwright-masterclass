//In this file we will have an object literal which will have all the environment variables that we want to use in our tests. We will export this object literal and import it in our tests.
type EnvInfo = 'qa' | 'uat' | 'dev';

const environments = {
    qa :{
        apiBaseUrl : 'http://64.227.160.186:9000/',
        uiBaseUrl : 'http://phoenix.techwithjatin.com/sign-in'
    },
    dev :{
        apiBaseUrl : 'http://64.227.160.186:9000/',
        uiBaseUrl : 'http://phoenix.techwithjatin.com/sign-in'
    },
    uat :{
        apiBaseUrl : 'http://64.227.160.186:9000/',
        uiBaseUrl : 'http://phoenix.techwithjatin.com/sign-in'
    }
}

//Reading the value from the environment variable and setting the environment accordingly. If the environment variable is not set, we will default to 'qa' environment.
//fallback to qa environment if the environment variable is not set.

const envName = (process.env.ENV?.toLowerCase() ?? 'uat') as EnvInfo;

 if(environments[envName] === undefined) {
    throw new Error(`Invalid environment name: ${envName}. Valid values are: ${Object.keys(environments).join(', ')}`);
}   

console.log("Test Execution starts on the Environment: ",envName);
export const ENV = environments[envName];


    


