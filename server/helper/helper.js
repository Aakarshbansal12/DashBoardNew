const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

module.exports = {
    fileUpload: async (file, folder = "images") => {
        if (!file) return "";

        const extension = path.extname(file.name);
        const filename = uuidv4() + extension;

        const uploadDir = path.join(process.cwd(), `public/${folder}`);
        const uploadPath = path.join(uploadDir, filename);

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        return new Promise((resolve, reject) => {
            file.mv(uploadPath, (err) => {
                if (err) return reject(err);
                resolve(`/${folder}/${filename}`);
            });
        });
    }
};
