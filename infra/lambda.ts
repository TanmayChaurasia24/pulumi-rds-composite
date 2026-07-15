import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

import { lambdaRole } from "./iam";
import { db, dbPassword } from "./rds";

export const initLambda = new aws.lambda.Function("init-db", {
    runtime: "nodejs20.x",
    handler: "index.handler",
    role: lambdaRole.arn,
    code: new pulumi.asset.FileArchive("./lambda"),
    timeout: 300,
    environment: {
        variables: {
            DB_HOST: db.address,
            DB_USER: "master",
            DB_PASSWORD: dbPassword
        }
    }
});
