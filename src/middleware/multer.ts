import path from "path";
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, process.env.FILE_UPLOAD_PATH as string);
  },
  filename: (req, file, cb) => {
    cb(
      null,
      `photo_${Date.now()}-${crypto.randomUUID()}${path.extname(file.originalname)}`,
    );
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    // image/jpeg, image/png,
    cb(null, true);
  } else {
    cb(new Error("Please upload an image file"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: parseInt(process.env.MAX_FILE_UPLOAD as string) },
});

export default upload;
