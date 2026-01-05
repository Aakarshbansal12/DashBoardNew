const db = require('../models');
const bcrypt = require('bcryptjs');
const hlper = require('../helper/helper');
const jwt = require('jsonwebtoken');
require('dotenv').config();
var SECRET_KEY = process.env.SECRET_KEY;
const mail = require('./smtpController')

module.exports = {
    signUp: async (req, res) => {
        try {
            const { name, email, country_code, number, password, status, location, confPassword } = req.body;
            let image = "";

            if (req.files && req.files.image) {
                image = await hlper.fileUpload(req.files.image);
            }

            if (password !== confPassword) {
                return res.status(400).json({ error: "Password and confirm password do not match" });
            }

            const hash = await bcrypt.hash(password, 10);

            const data = await db.user.create({
                name,
                email,
                password: hash,
                country_code,
                number,
                status,
                location,
                image
            });

            return res.status(201).json({
                message: "User registered successfully",
                data
            });

        } catch (error) {
            console.log(error, "error in signUp");
            return res.status(500).json({ error: "Internal server error" });
        }
    },
    // logIn: async (req, res) => {
    //     try {
    //         const { email, password } = req.body;

    //         const users = await db.user.findOne({
    //             where: { email: email, role: '0' }
    //         });

    //         if (!users) {
    //             return res.json({ message: 'email or password is incorrect' });
    //         }

    //         const isMatch = await bcrypt.compare(password, users.password);
    //         if (!isMatch) {
    //             return res.json({ message: 'email or password is incorrect' });
    //         }

    //         const token = jwt.sign({ id: users.id }, SECRET_KEY);

    //         await mail.sendEmail({
    //             to: "helo@yopmail.com",
    //             subject: "User Logged In",
    //             message: `User ${users.email} logged in successfully!`
    //         });

    //         return res.json({
    //             message: 'Login Successful',
    //             token
    //         });

    //     } catch (error) {
    //         console.log("Login Error:", error);
    //         return res.status(500).json({ error: "Internal server error" });
    //     }
    // },

    logIn: async (req, res) => {
        try {
            const { email, password } = req.body;

            const users = await db.user.findOne({
                where: { email: email, role: '0' }
            });

            if (!users) {
                return res.json({ message: 'email or password is incorrect' });
            }

            const isMatch = await bcrypt.compare(password, users.password);
            if (!isMatch) {
                return res.json({ message: 'email or password is incorrect' });
            }
            const otp = Math.floor(1000 + Math.random() * 9000);
            const SaveOtp = await db.user.update({ otp: otp }, { where: { id: users.id } });

            // await mail.sendEmail({
            //     to: "helo@yopmail.com",
            //     subject: "OTP",
            //     message: `OTP ${otp} to LogIn . Expires in 5 minutes`
            // });

            return res.json({
                message: 'Email and Password are correct',
                SaveOtp
            });

        } catch (error) {
            console.log("Login Error:", error);
            return res.status(500).json({ error: "Internal server error" });
        }
    },
    verifyOtp: async (req, res) => {
        try {
            const { otp } = req.body;

            const user = await db.user.findOne({ where: { otp } });

            if (!user) {
                return res.status(400).json({ message: "OTP invalid" });
            }

            const token = jwt.sign({ id: user.id }, SECRET_KEY);

            await db.user.update(
                { otp: 0, verifyotp: 1 },
                { where: { id: user.id } }
            );
            // await mail.sendEmail({
            //     to: "helo@yopmail.com",
            //     subject: "User Logged In",
            //     message: `User logged in successfully!`
            // });
            return res.json({
                message: 'Login Successful',
                token
            });

        } catch (error) {
            console.log("Error in verifyOtp:", error);
            return res.status(400).json({ message: "Invalid OTP" });

        }
    },

    getAllUsers: async (req, res) => {
        try {
            let { page, limit } = req.query;

            page = page ? parseInt(page) : 1;
            limit = limit ? parseInt(limit) : 3;

            const offset = (page - 1) * limit;

            const { count, rows } = await db.user.findAndCountAll({
                where: { role: '1' },
                limit: limit,
                offset: offset,
                order: [['id', 'DESC']],
            });

            return res.json({
                success: true,
                totalUsers: count,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
                data: rows
            });

        } catch (error) {
            console.log(error, "error in getting All users");
            return res.status(500).json({ message: "Internal server error" });
        }
    },
    getUser: async (req, res) => {
        try {
            userId = req.params.id;
            const data = await db.user.findByPk(userId);
            return res.json(data);
        } catch (error) {
            console.log(error, "error in get User");
        }
    },
    updateStatus: async (req, res) => {
        try {
            const { id } = req.params;

            const user = await db.user.findOne({ where: { id } });
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            const newStatus = user.status === '1' ? '0' : '1';
            await db.user.update(
                { status: newStatus },
                { where: { id } }
            );
            return res.json({
                message: 'Status updated successfully',
                status: newStatus,
            });

        } catch (error) {
            console.error('Error in updateStatus:', error);
            res.status(500).json({ message: 'Server error' });
        }
    },
    deleteUser: async (req, res) => {
        try {
            userId = req.params.id;
            const data = await db.user.destroy({
                where: { id: userId }
            })


            return res.json({
                message: 'deleted Successfully'
            })
        } catch (error) {
            console.log(error, "error in delete");
        }
    },
    updateUser: async (req, res) => {
        try {
            userId = req.params.id;
            const { name, number, email, location, country_code } = req.body;
            const existingUser = await db.user.findByPk(userId);
            if (!existingUser) {
                return res.status(404).json({ message: "User not found" });
            }

            let image = existingUser.image;
            if (req.files && req.files.image) {
                image = await hlper.fileUpload(req.files.image);
            }
            const data1 = await db.user.update({
                name: name,
                number: number,
                email: email,
                image: image,
                location: location,
                country_code: country_code
            }, {
                where: { id: userId }
            })


            return res.json({
                message: 'updated Successfully'
            })

        } catch (error) {
            console.log(error, "error in update User")
        }
    },
    updatePassword: async (req, res) => {
        try {
            const { password, newPassword, confPassword } = req.body;
            const token = req.headers.authorization.split(" ")[1];
            const decode = jwt.verify(token, SECRET_KEY)
            const userId = decode.id
            let user = await db.user.findByPk(userId)

            const oldPass = await bcrypt.compare(password, user.password);
            if (!oldPass) {
                return res.json({
                    message: 'old password is not correct'
                })
            }
            const oldNew = await bcrypt.compare(newPassword, user.password);
            if (oldNew) {
                return res.json({
                    message: 'old and new password should not be same'
                })
            }

            if (newPassword != confPassword) {
                return res.json({
                    message: 'new and confirm are not same'
                })
            }
            const hash = await bcrypt.hash(newPassword, 10);
            const data = await db.user.update({
                password: hash
            }, {
                where: { id: userId }
            })

            return res.json({
                message: 'password updated successfully'
            })

        } catch (error) {
            console.log(error, "error in update Password");
        }
    },

}