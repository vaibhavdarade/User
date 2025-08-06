const fp = require('fastify-plugin');
const { Client } = require('pg');

async function pgConnector(fastify, options) {
  const client = new Client({
    host: 'localhost',
    user: 'postgres',
    port: 5432,
    password: 'sql@123',
    database: 'users-data',
  });

  try {
    await client.connect();
    console.log('✅ Connected to PostgreSQL successfully');
    fastify.decorate('pg', client);
    const res = await client.query('SELECT * FROM users');
    console.log('📦 Sample data:', res.rows);

    // Close the DB connection gracefully when Fastify shuts down
    fastify.addHook('onClose', async (instance, done) => {
      await client.end();
      console.log('❎ PostgreSQL connection closed');
      done();
    });

  } catch (err) {
    console.error('❌ PostgreSQL connection error:', err.message);
    throw err; 
  }
}

module.exports = fp(pgConnector);
