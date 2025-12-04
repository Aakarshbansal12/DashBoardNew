const db = require('../models')

module.exports = {
    addPromo: async (req, res) => {
        try {
            const { code, discount, status } = req.body;
            const data = await db.promo_code.create({
                code: code,
                discount: discount,
                status: status
            })
            return res.json(data);

        } catch (error) {
            console.log(error, 'error in adding promo code')
            return res.status(500).json({ success: false, message: "unable to add Promo code" })
        }
    },
    updatePromo: async (req, res) => {
        try {
            const { code, discount, status } = req.body;
            const { id } = req.params;
            const user = await db.promo_code.findOne({
                where: { id: id }
            })
            if (!user) {
                return res.json({
                    message: 'User not Found'
                })
            }
            const data = await db.promo_code.update({
                code: code,
                discount: discount,
                status: status

            }, {

                where: { id: user.id }
            })

            return res.json({
                message: 'promo code Updated Successfully'
            })

        } catch (error) {
            console.log(error, 'error in updating promo code')
            return res.status(500).json({ success: false, message: "unable to update Promo code" })
        }
    },
    getPromo: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.promo_code.findOne({
                where: { id: id }
            })

            if (!user) {
                return res.json({
                    message: 'user not found'
                })
            }
            const data = await db.promo_code.findOne({
                where: {
                    id: user.id
                }
            })

            return res.json(data);
        } catch (error) {

        }
    },
    getAllPromo: async (req, res) => {
        try {
            const data = await db.promo_code.findAll({
                order: [['id', "DESC"]]
            });
            return res.json(data)

        } catch (error) {
            console.log(error, 'error in geting promo code')
            return res.status(500).json({ success: false, message: "unable to get Promo code" })
        }
    },
    deletePromo: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.promo_code.findOne({
                where: { id: id }
            })

            if (!user) {
                return res.json({
                    message: 'user not found'
                })
            }

            const data = await db.promo_code.destroy({
                where: {
                    id: user.id
                }
            })

            return res.status(200).json({ success: true, message: "Deleted Successfully" });
        } catch (error) {
            console.log(error, 'error in deleting promo code')
            return res.status(500).json({ success: false, message: "unable to delete Promo code" })
        }
    },
    updatePromoStatus: async (req, res) => {
            try {
                const { id } = req.params;
                const user = await db.promo_code.findOne({
                    where: { id: id },
                });
    
                if (!user) {
                    return res.status(404).json({ message: "Promo Code not found" });
                }
    
                const newStatus = user.status == '0' ? '1' : '0';
    
                await db.promo_code.update({ status: newStatus }, { where: { id: id } });
    
                return res.json({
                    message: 'Status updated successfully',
                    status: newStatus,
                });
    
            } catch (error) {
                console.log(error, "error in updating status");
            }
        },
}