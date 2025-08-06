const fastify = require('fastify')({ logger: true });
require('dotenv').config();

fastify.register(require('./plugin/postgres'));
fastify.register(require('./route/user.route'));

const start = async () => {
  try {
    await fastify.listen({ port: process.env.PORT || 3000 });
    console.log(`🚀 Server running at http://localhost:${process.env.PORT || 3000}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
