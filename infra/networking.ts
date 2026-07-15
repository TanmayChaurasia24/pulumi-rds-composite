import * as aws from "@pulumi/aws";


export const securityGroup = new aws.ec2.SecurityGroup("postgres-sg", {
    description: "Allow postgres",

    ingress: [
        {
            protocol: "tcp",
            fromPort: 5432,
            toPort: 5432,
            cidrBlocks: ["0.0.0.0/0"]
        }
    ],

    egress: [
        {
            protocol: "-1",
            fromPort: 0,
            toPort: 0,
            cidrBlocks: ["0.0.0.0/0"]
        }
    ]
})