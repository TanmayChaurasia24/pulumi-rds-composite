import { db, dbPassword } from "./infra/rds";
import { secret } from "./infra/secrets";
import "./infra/invoke"; // This triggers the lambda invocation (which imports lambda.ts)

// Export the connection details so Pulumi prints them to the console when it's done!
export const dbAddress = db.address;
export const dbPort = db.port;
export const password = dbPassword;
export const secretArn = secret.arn;
