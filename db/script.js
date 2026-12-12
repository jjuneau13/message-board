const { Client } = require("pg");

const SQL =
  "CREATE TABLE IF NOT EXISTS messages (id INTEGER GENERATED ALWAYS AS IDENTITY, author VARCHAR(20), message VARCHAR(255))";

async function main() {
  const client = new Client(
    process.env.DATABASE_URL
      ? {
          connectionString: process.env.DATABASE_URL,
          ssl: { rejectUnauthorized: false },
        }
      : {
          host: process.env.PGHOST,
          user: process.env.PGUSER,
          database: process.env.PGDATABASE,
          password: process.env.PGPASSWORD,
          port: process.env.PGPORT,
        },
  );
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main().catch((err) => {
  console.log(err);
});
