import { v2 as cloudinaryV2 } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

cloudinaryV2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinaryV2,
  params: {
    folder: "sih-new-trace",
    format: async (req, file) => "png",
    public_id: (req, file) => file.originalname,
  },
} as any);

const upload = multer({ storage: storage });

export const cloudinary = cloudinaryV2;
export default upload;
