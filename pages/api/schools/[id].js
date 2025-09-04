import mysql from "mysql2/promise";

export default async function handler(req, res) {
  const { id } = req.query;

  const connection = await mysql.createConnection({
    


  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,        
  waitForConnections: true,
  
  

  });

  const [rows] = await connection.execute(
    "SELECT * FROM schools WHERE id = ?",
    [id]
  );
  await connection.end();

  if (rows.length === 0) {
    return res.status(404).json({ message: "School not found" });
  }

  res.status(200).json(rows[0]);
}

