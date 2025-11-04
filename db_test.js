// const db = require('./src/config/db.ts');

import db from './src/config/db.ts'

async function testConnection() {
  try {
    const [rows] = await db.query('SELECT * FROM users');
    console.log('Users:', rows);
  } catch (err) {
    console.error('Connection error:', err);
  } finally {
    await db.end();
  }
}

testConnection();