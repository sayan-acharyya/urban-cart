import { v2 as cloudinary } from "cloudinary";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config(); // make sure your .env is loaded

// ✅ Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_SECRET_KEY,
});

// ✅ Use memory storage (file stays in RAM)
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ✅ Upload image from memory to Cloudinary
async function imageUploadUtil(file) {
  if (!file) throw new Error("No file provided");

  // Convert buffer to Base64 Data URI
  const base64File = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(base64File, {
    resource_type: "auto",
    folder: "uploads", // optional folder in your Cloudinary account
  });

  return result;
}

export { upload, imageUploadUtil };
