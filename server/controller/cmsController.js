const db = require('../models')
const helper = require('../helper/helper');


module.exports = {
    getPrivacy: async (req, res) => {
        try {
            const data = await db.cms.findOne({
                where: { type: '0' }
            })

            return res.json(data);
        } catch (error) {
            console.log(error, "erro in privacy");
        }
    },
    updatePrivacy: async (req, res) => {
        try {
            const { content } = req.body;
            const data = await db.cms.update({
                content: content
            }, {
                where: { type: '0' }
            }
            )
            return res.json(data);

        } catch (error) {
            console.log(error, 'error in update privacy')
        }
    },
    getTerms: async (req, res) => {
        try {
            const data = await db.cms.findOne({

                where: { type: '2' }

            })
            return res.json(data);
        } catch (error) {
            console.log(error, "eroroo in getting  Terms")
        }
    },
    updateTerms: async (req, res) => {
        try {
            const { content } = req.body;
            const data = await db.cms.update({
                content: content
            }, {
                where: { type: '2' }
            }
            )
            return res.json(data);

        } catch (error) {
            console.log(error, 'error in update Terms')
        }
    },
    getAboutUs: async (req, res) => {
        try {
            const data = await db.cms.findOne({
                where: { type: "1" },
                include: [
                    {
                        model: db.aboutus_image,
                        as: "aboutusImage",   
                        attributes: ["id", "image"]
                    }
                ]
            });

            if (!data) {
                return res.status(404).json({ message: "CMS record not found" });
            }

            return res.json({
                message: "About Us Data",
                data: data
            });

        } catch (error) {
            console.log(error, "error in getting about us");
            return res.status(500).json({ error: "Internal Server Error" });
        }
    },

    updateAboutUs: async (req, res) => {
        try {
            const { content } = req.body;

            const cmsData = await db.cms.findOne({ where: { type: "1" } });

            if (!cmsData) {
                return res.status(404).json({ message: "CMS record not found" });
            }

            await db.cms.update(
                { content: content },
                { where: { type: "1" } }
            );

            let savedImages = [];

            // STEP 2: Upload New Images
            if (req.files && req.files.image) {
                let files = req.files.image;

                if (!Array.isArray(files)) {
                    files = [files];
                }

                for (const file of files) {
                    const filePath = await helper.fileUpload(file, "cms");

                    // Save each image in aboutus_image table
                    const img = await db.aboutus_image.create({
                        aboutus_id: cmsData.id,
                        image: filePath
                    });

                    savedImages.push(img);
                }
            }

            return res.json({
                message: "About Us Updated Successfully",
                content: content,
                uploaded_images: savedImages
            });

        } catch (error) {
            console.log(error, "error in update about us");
            res.status(500).json({ error: "Internal Server Error" });
        }
    },
    deleteAboutUsImage: async (req, res) => {
    try {
        const { id } = req.params;

        const img = await db.aboutus_image.findOne({ where: { id } });

        if (!img) {
            return res.status(404).json({ message: "Image not found" });
        }

        await db.aboutus_image.destroy({ where: { id } });

        return res.json({
            message: "Image deleted successfully",
            deleted_id: id
        });

    } catch (error) {
        console.log("Error deleting image:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
},

}