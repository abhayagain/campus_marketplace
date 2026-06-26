const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// 1. Configure Cloudinary with your hidden .env credentials
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// 2. Set up the storage engine rules
const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'campus_marketplace', // The folder name inside your Cloudinary dashboard
        allowed_formats: ['jpg', 'png', 'jpeg'], // Restrict file types for security
    },
});

// 3. Initialize Multer with our storage rules
const upload = multer({ storage: storage });

module.exports = upload;