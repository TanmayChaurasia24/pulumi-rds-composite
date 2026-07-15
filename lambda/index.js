const { Client } = require("pg");

exports.handler = async () => {
    const client = new Client({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: "postgres",
        ssl: {
            rejectUnauthorized: false
        }
    });

    await client.connect();
    
    // In PostgreSQL, CREATE DATABASE cannot run inside a transaction block.
    // The pg client doesn't use transactions by default so this is fine.
    try {
        await client.query(`CREATE DATABASE orders`);
    } catch (e) {
        // If it already exists, that's fine.
        console.log(e);
    }

    await client.end();

    return {
        status: "done"
    };
};
