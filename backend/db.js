const { Pool } = require('pg');
require('dotenv').config();

let pool;

if (process.env.DATABASE_URL) {
console.log("Connecting to Neon PostgreSQL...");

pool = new Pool({  
    connectionString: process.env.DATABASE_URL,  
    ssl: {  
        rejectUnauthorized: false  
    }  
});

} else {
console.log("Connecting to local PostgreSQL...");

pool = new Pool({  
    user: process.env.DB_USER,  
    host: process.env.DB_HOST,  
    database: process.env.DB_NAME,  
    password: process.env.DB_PASSWORD,  
    port: Number(process.env.DB_PORT)  
});

}

module.exports = pool;