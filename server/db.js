const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "todo_app",
  password: "GHS*dy8LhI/DGy+AGm4",
  port: 5432,
});

module.exports = pool;