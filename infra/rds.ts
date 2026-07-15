import * as aws from "@pulumi/aws";
import * as random from "@pulumi/random";
import { securityGroup } from "./networking";

const password = new random.RandomPassword("db-password", {
    length: 20,
    special: false
});

export const dbPassword = password.result;

export const db = new aws.rds.Instance("postgres", {
    allocatedStorage: 20,
    engine: "postgres",
    engineVersion: "15",
    instanceClass: "db.t4g.micro",
    username: "master",
    password: password.result,
    skipFinalSnapshot: true,
    publiclyAccessible: true,
    vpcSecurityGroupIds: [securityGroup.id]
});