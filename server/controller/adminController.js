const db = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();
var SECRET_KEY = process.env.SECRET_KEY;
const helper = require('../helper/helper');

module.exports = {
    getAdmin: async (req, res) => {
        try {
            const data = await db.user.findOne({
                where: {
                    role: '0'
                }
            })

            res.json(data);
        } catch (error) {
            console.log(error, "error in admin profile")
        }
    },
    updateAdminPassword: async (req, res) => {
        try {
            const { password, newPassword, confPassword } = req.body;

            const authHeader = req.headers.authorization;
            if (!authHeader)
                return res.status(401).json({ message: "No token provided" });

            const token = authHeader.split(" ")[1];
            const decode = jwt.verify(token, SECRET_KEY);
            const userId = decode.id;

            const user = await db.user.findByPk(userId);

            const oldPass = await bcrypt.compare(password, user.password);
            if (!oldPass)
                return res.status(400).json({ message: "Old password is incorrect" });

            const oldNew = await bcrypt.compare(newPassword, user.password);
            if (oldNew)
                return res.status(400).json({ message: "Old and new password should not be the same" });

            if (newPassword !== confPassword)
                return res.status(400).json({ message: "New and confirm password do not match" });

            const hash = await bcrypt.hash(newPassword, 10);
            await db.user.update({
                password: hash
            },
                {
                    where: { id: userId }
                });

            return res.status(200).json({ message: "Password updated successfully" });

        } catch (error) {
            console.error(error, "Error in update Password");
            return res.status(500).json({ message: "Internal server error" });
        }
    },
    updateAdmin: async (req, res) => {
        try {
            userId = req.admin.id;
            const { name, number, email, country_code } = req.body;
            const existingUser = await db.user.findByPk(userId);
            if (!existingUser) {
                return res.status(404).json({ message: "User not found" });
            }

            let image = existingUser.image;
            if (req.files && req.files.image) {
                image = await helper.fileUpload(req.files.image);
            }
            const data1 = await db.user.update({
                name: name,
                number: number,
                email: email,
                image: image,
                country_code: country_code
            }, {
                where: { id: userId }
            })


            return res.json({
                message: 'updated Successfully'
            })

        } catch (error) {
            console.log(error, "error in update Admin")
        }
    },
    dashboard: async (req, res) => {
        try {
            let user = await db.user.count({
                where: { role: '1' }
            });
            let booking = await db.booking.count();
            let category = await db.category.count();
            let product = await db.product.count();
            return res.status(200).json({ message: "Data fetched successfully", user, category, product, booking });

        } catch (error) {
            console.log(error, "error in count dashboard");
        }
    },
    userApexChart: async (req, res) => {
        try {
            const [rows] = await db.sequelize.query(`
            SELECT 
                DATE_FORMAT(createdAt, '%Y-%m') AS month,
                COUNT(*) AS count
            FROM \`user\`
            WHERE role = '1'
            GROUP BY DATE_FORMAT(createdAt, '%Y-%m')
            ORDER BY month;
        `);

            const months = rows.map(r => r.month);
            const counts = rows.map(r => r.count);

            return res.json({ months, counts });

        } catch (error) {
            console.log("APEX CHART ERROR:", error);
            return res.status(500).json({ message: "Server Error", error });
        }
    },
    bookingApexChart: async (req, res) => {
        try {
            const [rows] = await db.sequelize.query(`
            SELECT 
                DATE_FORMAT(createdAt, '%Y-%m') AS month,
                COUNT(*) AS count
            FROM \`booking\`
            GROUP BY DATE_FORMAT(createdAt, '%Y-%m')
            ORDER BY month;
        `);

            const months = rows.map(r => r.month);
            const counts = rows.map(r => r.count);

            return res.json({ months, counts });

        } catch (error) {
            console.log("BOOKING APEX CHART ERROR:", error);
            return res.status(500).json({ message: "Server Error", error });
        }
    }



}