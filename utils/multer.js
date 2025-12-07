import multer from "multer";
// Configure multer storage
const storage = multer.diskStorage({
    // cb: callback
  destination: function (req, file, cb) {
    cb(null, "images/");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + file.originalname;
    cb(null, uniqueSuffix);
  },
});
// Optional: File filter (only images)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); 
  } 
  else {
    cb(new Error("Only images are allowed"), false);
  }
};
// Create multer instance
export const upload = multer({ storage, fileFilter });