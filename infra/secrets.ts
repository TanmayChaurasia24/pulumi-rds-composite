import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

import { dbPassword } from "./rds";

export const secret = new aws.secretsmanager.Secret("master-secret");

new aws.secretsmanager.SecretVersion("master-secret-version", {
    secretId: secret.id,
    secretString: pulumi.interpolate`{
        "username":"master",
        "password":"${dbPassword}"
    }`
});