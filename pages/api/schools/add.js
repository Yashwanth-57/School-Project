import { v2 as cloudinary } from "cloudinary";
import formidable from "formidable";
import mysql from "mysql2/promise";

export const config = { api: { bodyParser: false } };

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req, res) {
  if (req.method !== "POST") 
    return res.status(405).json({ error: "Method not allowed" });

  const form = formidable({ keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: "Error parsing form data" });
    if (!files.image) return res.status(400).json({ error: "Image is required" });

    try {
      // Handle image
      const imageFile = Array.isArray(files.image) ? files.image[0] : files.image;
      const filePath = imageFile.filepath || imageFile.path;

      const uploadResult = await cloudinary.uploader.upload(filePath, { folder: "schools" });
      const imageUrl = uploadResult.secure_url;

      // Extract string values from arrays
      const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
      const address = Array.isArray(fields.address) ? fields.address[0] : fields.address;
      const city = Array.isArray(fields.city) ? fields.city[0] : fields.city;
      const state = Array.isArray(fields.state) ? fields.state[0] : fields.state;
      const contact = Array.isArray(fields.contact) ? fields.contact[0] : fields.contact;
      const email_id = Array.isArray(fields.email_id) ? fields.email_id[0] : fields.email_id;

      // Insert into MySQL
      const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: process.env.DB_PORT,
      });

      await connection.execute(
        "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
        [name, address, city, state, contact, imageUrl, email_id]
      );

      await connection.end();
      res.status(200).json({ message: "School added successfully", imageUrl });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Database insert failed" });
    }
  });
}







