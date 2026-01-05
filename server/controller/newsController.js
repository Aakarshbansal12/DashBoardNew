const db = require('../models')
const helper = require('../helper/helper');

module.exports = {
    addNews: async (req, res) => {
        try {
            const { title, description } = req.body;
            let image = "";
            if (req.files && req.files.image) {
                image = await helper.fileUpload(req.files.image)
            }
            const data = await db.news.create({
                title: title,
                description: description,
                image: image
            })

            return res.status(200).json(data);

        } catch (error) {
            console.log(error, "error in adding news")
        }
    },
    getAllNews: async (req, res) => {
        try {
            const data = await db.news.findAll();
            return res.status(200).json(data)

        } catch (error) {
            console.log(error, 'eror in getting all news')
        }
    },
    getNews: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.news.findOne({
                where: { id: id }
            })
            if (!user) {
                return res.status(404).json({ message: "news not found" })
            }
            return res.status(200).json(user);

        } catch (error) {
            console.log(error, 'error in gettingthe news')
        }
    },
    updateNews: async (req, res) => {
        try {
            const { title, description } = req.body;
            const { id } = req.params;
            const user = await db.news.findOne({
                where: { id: id }
            })
            if (!user) {
                return res.status(404).json({ message: "news not found" })
            }
            let image = user.image;
            if (req.files && req.files.image) {
                image = await helper.fileUpload(req.files.image)
            }
            await db.news.update({
                title: title,
                description: description,
                image: image
            }, {
                where: { id: id }
            })
            return res.status(200).json({ message: 'news Updated Successfully' })

        } catch (error) {
            console.log(error, "error in updating the news")
        }
    },
    deleteNews: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.news.findOne({
                where: { id: id }
            })
            if (!user) {
                return res.status(404).json({ message: "news not found" })
            }
            await db.news.destroy({
                where: {
                    id: id
                }
            })
            return res.status(200).json({ message: 'news Deleted  Successfully' })

        } catch (error) {
            console.log(error, "eror in deleting the newws")
        }
    },
    imageUpload: async (req, res) => {
        try {
            let image = "";
            if (req.files && req.files.image) {
                image = await helper.fileUpload(req.files.image)
            }
            return res.status(200).json(image);

        } catch (error) {
            console.log(error, "error in adding news")
        }
    }

}