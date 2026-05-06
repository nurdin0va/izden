import pg from 'pg';
const { Pool } = pg;
export const pool = new Pool({
  database: "izdengo",
  port: 5432,
  host: "localhost",
  user: "postgres",
  password: "aseda2008",
});

pool
  .connect()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log("Failed connect to DB (PG Server not running in this environment)", err.message);
  });
