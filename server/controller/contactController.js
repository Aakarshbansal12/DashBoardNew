const db = require('../models')

module.exports = {
    getContact: async (req, res) => {
        try {
            const { id } = req.params;
            const data = await db.contact_us.findOne({
                where: { id: id }
            })
            return res.status(200).json(data);
        } catch (error) {
            console.log(error, 'error in get contact');
        }
    },
    getAllContact: async (req, res) => {
        try {
            const data = await db.contact_us.findAll()
            return res.status(200).json(data);
        } catch (error) {
            console.log(error, 'error in getting contact');
        }
    },
    deleteContact: async (req, res) => {
        try {
            userId = req.params.id;
            const data = await db.contact_us.destroy({
                where: { id: userId }
            })
            return res.json({
                message: 'deleted Successfully'
            })
        } catch (error) {
            console.log(error, 'error in delete contact');
        }
    }
}