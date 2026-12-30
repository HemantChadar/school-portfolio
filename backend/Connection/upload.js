// const multer = require("multer");
// const path = require("path");

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, path.join(__dirname, "../uploads"));
//     },
//     filename: (req, file, cb) => {
//         const uniqueName =
//             Date.now() + "-" + Math.round(Math.random() * 1E9)
//             + path.extname(file.originalname);

//         cb(null, uniqueName);
//     }
// });

// const fileFilter = (req, file, cb) => {
//     console.log("mimetype:", file.mimetype);

//     const allowedMimeTypes = [
//         "image/jpeg",
//         "image/jpg",
//         "image/png",
//         "image/webp"
//     ];

//     if (allowedMimeTypes.includes(file.mimetype)) {
//         cb(null, true);
//     } else {
//         cb(new Error("Only images allowed"), false);
//     }
// };

// const upload = multer({
//     storage,
//     fileFilter
// });

// module.exports = upload;


const multer = require("multer");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// storage config - photo ab Cloudinary par jayegi
const storage = {
    _handleFile: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1E9);

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "school-portfolio",
                public_id: uniqueName,
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    console.log("Cloudinary error:", error.message || JSON.stringify(error));
                    console.log("Cloud name:", process.env.CLOUDINARY_CLOUD_NAME);
                    console.log("API Key hai kya:", !!process.env.CLOUDINARY_API_KEY);
                    console.log("API Secret hai kya:", !!process.env.CLOUDINARY_API_SECRET);
                    return cb(error);
                }
                console.log("Photo Cloudinary par gayi:", result.secure_url);
                cb(null, {
                    path: result.secure_url,
                    filename: result.public_id,
                    size: result.bytes
                });
            }
        );

        file.stream.pipe(stream);
    },
    _removeFile: (req, file, cb) => {
        cloudinary.uploader.destroy(file.filename, () => cb(null));
    }
};

const fileFilter = (req, file, cb) => {
    console.log("mimetype:", file.mimetype);

    const allowedMimeTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp"
    ];

    if (allowedMimeTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only images allowed"), false);
    }
};

const upload = multer({
    storage,
    fileFilter
});

module.exports = upload;