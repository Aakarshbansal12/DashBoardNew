const db = require('../models');

module.exports = {
    getAllRating: async (req, res) => {
        try {
            const data = await db.rating.findAll({

                include: [
                    { model: db.user, as: "userRating" },
                    { model: db.product, as: "productRating" }
                ]
            })
            return res.json(data);
        } catch (error) {
            console.log(error, 'error in adding query')
        }
    },
    getRating: async (req, res) => {
        try {
            const { id } = req.params;
            const ratings = await db.rating.findOne({
                where: { id: id },
                include: [
                    { model: db.user, as: "userRating" },
                    { model: db.product, as: "productRating" }
                ]
            })
            if (!ratings) {
                return res.status(404).json({
                    message: 'rating not found'
                });
            }

            return res.status(200).json(ratings);
        } catch (error) {
            console.log(error, "erro in getting the rating");
        }
    },
    getAvgRating: async (req, res) => {
        try {
            const avgRatings = await db.rating.findAll({
                attributes: [
                    'product_id',
                    [db.Sequelize.fn('AVG', db.Sequelize.col('rating')), 'avg_rating']
                ],
                include: [
                    { model: db.product, as: 'productRating', attributes: ['id', 'name'] }
                ],
                group: ['product_id', 'productRating.id', 'productRating.name']
            });

            return res.json(avgRatings);
        } catch (error) {
            console.log(error, 'error in calculating average rating');
            return res.status(500).json({ message: 'Internal server error' });
        }
    },
    deleteRating: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.rating.findOne({
                where: { id: id }
            })
            if(!user){
                return res.json("unable to find rating")
            }
            await db.rating.destroy({
                where:{id:id}
            })
            return res.json({
                message: 'Rating deleted Successfully'
            })
        } catch (error) {
            console.log(error, "error in delete Rating")
        }
    }

}