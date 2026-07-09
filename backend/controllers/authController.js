const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const logger = require("../utils/logger");


exports.register = async (req, res) => {

    try {

        const {
            full_name,
            username,
            email,
            password,
            role
        } = req.body;

        const exists = await User.findByEmail(email);

        if (exists) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create(
            full_name,
            username,
            email,
            hashedPassword,
            role || "staff"
        );

        const token = generateToken(user);

        res.status(201).json({
            success: true,
            token,
            user
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findByEmail(email);

        if (!user) {

            return res.status(400).json({
                message: "Invalid credentials"
            });

        }

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {

            return res.status(400).json({
                message: "Invalid credentials"
            });

        }

        const token = generateToken(user);

        res.json({

            success: true,

            token,

            user: {

                id: user.id,

                full_name: user.full_name,

                email: user.email,

                role: user.role

            }

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

};

exports.profile = async (req, res) => {

    const user = await User.findById(req.user.id);

    res.json(user);

};