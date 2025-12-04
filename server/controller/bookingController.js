const db = require('../models')

module.exports = {
    addBooking: async (req, res) => {
        try {
            const { product_id, status, start_date, end_date, delivery_amount, return_amount, promo_id, user_id, booking_code, booking_date, booking_time } = req.body;
            const data = await db.booking.create({
                product_id: product_id,
                status: status,
                start_date: start_date,
                end_date: end_date,
                delivery_amount: delivery_amount,
                return_amount: return_amount,
                promo_id: promo_id,
                user_id: user_id,
                booking_code: booking_code,
                booking_date:booking_date,
                booking_time:booking_time
            })

            return res.json(data);
        } catch (error) {
            console.log(error, "error in adding Booking")
            return res.status(500).json({ success: false, message: "unable to add Booking" })
        }
    },
    getBooking: async (req, res) => {
        try {
            const { id } = req.params;
            const booking = await db.booking.findOne({
                where: { id: id },
                include: [
                    { model: db.product, as: "bookingProduct" },
                    { model: db.user, as: "bookingUser" },
                    { model: db.promo_code, as: "bookingPromo" }
                ]
            });
            if (!booking) {
                return res.status(404).json({
                    message: 'booking not found'
                });
            }

            return res.json(booking);

        } catch (error) {
            console.log(error, "error in Viewing Booking")
            return res.status(500).json({ success: false, message: "unable to view Booking" })
        }
    },
    getAllBooking: async (req, res) => {
        try {
            const data = await db.booking.findAll({
                include: [
                    { model: db.product, as: "bookingProduct" },
                    { model: db.user, as: "bookingUser" },
                    { model: db.promo_code, as: "bookingPromo" }
                ],
                order: [['id', "DESC"]]
            })
            return res.json(data)

        } catch (error) {
            console.log(error, "error in Viewing All Booking")
            return res.status(500).json({ success: false, message: "unable to view All Booking" })
        }
    },
    updateBookingStatus: async (req, res) => {
            try {
                const { id } = req.params;
                const user = await db.booking.findOne({ where: { id } })
                if (!user) {
                    return res.status(404).json({ message: 'User not found' });
                }
                const newStatus = user.status === '1' ? '0' : '1';
                await db.booking.update(
                    { status: newStatus },
                    { where: { id } }
                );
                return res.json({
                    message: 'Status updated successfully',
                    status: newStatus,
                });
    
            } catch (error) {
                console.log(error, "error in update status")
            }
        },
    updateBooking: async (req, res) => {
        try {
            const { product_id, start_date, end_date, delivery_amount, return_amount, promo_id, user_id ,booking_code , booking_date, booking_time} = req.body;
            const { id } = req.params;
            const user = await db.booking.findOne({
                where: { id: id }
            })
            if (!user) {
                return res.json({
                    message: 'User not Found'
                })
            }

            await db.booking.update({
                product_id: product_id,
                start_date: start_date,
                end_date: end_date,
                delivery_amount: delivery_amount,
                return_amount: return_amount,
                promo_id: promo_id,
                user_id: user_id,
                booking_code:booking_code,
                booking_date:booking_date,
                booking_time:booking_time
            },
                {
                    where: { id: user.id }
                })
            return res.json({
                message: 'booking Updated Successfully'
            })
        } catch (error) {
            console.log(error, "error in update status")
        }
    },
    deleteBooking: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.booking.findOne({
                where: { id: id }
            })
            if (!user) {
                return res.json({
                    message: 'User not Found'
                })
            }
            await db.booking.destroy({
                where: { id: id }
            })
            return res.status(200).json({ success: true, message: "deleted" })
        } catch (error) {
            console.log(error, "error in delete booking")
        }
    }
}