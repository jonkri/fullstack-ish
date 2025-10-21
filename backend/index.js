import { Client } from "pg";
import dotenv from "dotenv";
import express from "express";
import path from "path";

dotenv.config();

const client = new Client({
  connectionString: process.env.PGURI
});

client.connect();

const app = express();

const port = process.env.PORT || 3000;

app.use(express.static(path.join(path.resolve(), "dist")));

// app.get("/api", (request, response) => {
//   response.send({ hejsan: 123 });
// });

app.get("/api", async (_request, response) => {
  const { rows } = await client.query("SELECT * FROM cities WHERE name = $1", [
    "Stockholm"
  ]);

  response.send(rows);
});

app.listen(port, () => {
  console.log(`Backend:et är igång på ${port}.`);
});
