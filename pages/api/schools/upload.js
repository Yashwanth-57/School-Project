import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const fileStr = req.body.data; // base64 image
      const uploadResponse = await cloudinary.uploader.upload(fileStr, {
        folder: "schoolImages",
      });
      res.status(200).json({ url: uploadResponse.secure_url });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Image upload failed" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}

