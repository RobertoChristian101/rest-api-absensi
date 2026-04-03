const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Absen",
  password: "bertoanakbaik",
  port: 5432
});

module.exports = pool;