import { UploadApiResponse } from "cloudinary";
import cloudinary from "../config/cloudinary.js";

interface UploadImageOptions {
  folder: string;
  public_id?: string;
}

export const uploadImage = (
  buffer: Buffer,
  options: UploadImageOptions
): Promise<UploadApiResponse> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: options.folder,
        public_id: options.public_id,
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        if (!result) return reject(new Error("Image upload failed"));

        resolve(result);
      }
    );

    stream.end(buffer);
  });
};

export const deleteImage = async (publicId: string) => {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
  });
};