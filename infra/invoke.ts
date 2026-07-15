import * as aws from "@pulumi/aws";

import { initLambda } from "./lambda";

new aws.lambda.Invocation("invoke-init", {

    functionName: initLambda.name,

    input: "{}"
});