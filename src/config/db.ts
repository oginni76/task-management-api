import * as dotenv from 'dotenv';
import * as mysql from 'mysql2';

dotenv.config();

// const mysql = require('mysql2');
if (!process.env.DB_HOST || !process.env.DB_PORT || !process.env.DB_USER || 
    !process.env.DB_PASSWORD || !process.env.DB_NAME) {
  throw new Error('Missing required database environment variables');
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

pool.on('error', err => console.error('DB Pool Error:', err));
export default pool.promise();  

// I need to add error logging here
//after creating the pool

//i need to consider connection limits or ssl too
