import { Client } from 'pg';

async function testConnection() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    console.log('Successfully connected to database');

    const queries = [
      'SELECT version()',
      'SELECT now()',
      'SELECT current_user'
    ];

    for (const query of queries) {
      console.log(`\nExecuting: ${query}`);
      const result = await client.query(query);
      console.log('Result:', result.rows[0]);
    }

  } catch (err: any) {
    console.error('Connection error:', {
      code: err.code,
      message: err.message,
      detail: err.detail,
      hint: err.hint
    });
    process.exit(1);
  } finally {
    await client.end();
  }
}

testConnection();
