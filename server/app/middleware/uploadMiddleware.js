const multer = require("multer");
const path = require("path");

// Configure storage destination and filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Files will be saved in the 'uploads' directory
    cb(null, '../public/assets/images');
  },
  filename: (req, file, cb) => {
    // Generate a unique filename with a timestamp
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// Initialize Multer upload instance
const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // Limit file size to 10MB
  fileFilter: (req, file, cb) => {
    //if(req.file){
        // Optional: Validate file types
        if (file.mimetype.startsWith('image/')) {
        cb(null, true);
        } else {
        cb(new Error('Only image files are allowed!'), false);
        }
    //}
  }
}).single('colorFile'); // 'file' is the field name from the React frontend

module.exports = upload;
