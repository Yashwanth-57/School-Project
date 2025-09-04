import mysql from "mysql2/promise";

export default async function handler(req, res) {
  try {
    const connection = await mysql.createConnection({
   host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,        // <--- IMPORTANT
  waitForConnections: true,
    });

    const [rows] = await connection.execute("SELECT 1 + 1 AS result");
    await connection.end();

    res.status(200).json({ message: "DB Connected!", result: rows[0].result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB Connection Failed", details: err.message });
  }
}

