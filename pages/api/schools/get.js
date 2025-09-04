import mysql from "mysql2/promise";

export default async function handler(req, res) {
  const connection = await mysql.createConnection({
   host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,        
  waitForConnections: true,
  });

  const { id } = req.query;

  let rows;
  if (id) {
    [rows] = await connection.execute("SELECT * FROM schools WHERE id = ?", [id]);
  } else {
    [rows] = await connection.execute("SELECT * FROM schools ORDER BY id DESC");
  }

  await connection.end();
  res.status(200).json(rows);
}





