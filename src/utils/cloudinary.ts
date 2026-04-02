// In cloudinary.js
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadOnCloudinary = async (filePath: string) => {
  try {
    if (!filePath) {
      throw new Error("File path is required");
    }

    // Validate file exists
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found at path: ${filePath}`);
    }

    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
      timeout: 120000, // 60 second timeout
      chunk_size: 12000000, // 6MB chunks
    });

    return response;
  } catch (error) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`Cloudinary upload error for ${filePath}:`, errorMessage);

    // Throw error with details for better debugging
    throw new Error(
      `Cloudinary upload failed: ${errorMessage}. File: ${filePath}`,
    );
  }
};

export const deleteFromCloudinary = async (publicId: string) => {
  try {
    if (!publicId) return false;
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === "ok";
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Cloudinary delete error:", errorMessage);
    throw error;
  }
};
