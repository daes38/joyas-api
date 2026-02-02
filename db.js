const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "0411",
  database: "joyas",
  port: 5432,
  allowExitOnIdle: true,
});

module.exports = pool;
