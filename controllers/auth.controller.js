const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require('../db')

const JWT_SECRET = "promise_obi";

function register(req, res) {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        });
    }

    if (name.length < 4 || password.length < 5) {
        return res.status(400).json({
            success: false,
            message: "Name must be at least 4 characters and Password at least 5 characters",
        });
    }

    const saltRounds = 10;
    const hashedPassword = bcrypt.hashSync(password, saltRounds);

    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    pool.query(sql, [name, email, hashedPassword], (err, result) => {
        if (err) {
            console.error("Error inserting data:", err);
            return res.status(500).json({
                success: false,
                message: "Error inserting users",
            });
        }

        res.status(201).json({
            success: true,
            data: { id: result.insertId, name, email, hashedPassword },
            message: "User Registered successfully",
        });
    })
}

function login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required",
        });
    }

    const sql = "SELECT * FROM users WHERE email = ?";
    pool.query(sql, [email], (err, results) => {
        if (err) {
            console.error("Error fetching user:", err);
            return res.status(500).json({
                success: false,
                message: "Error fetching user",
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const user = results[0];
        const isPasswordValid = bcrypt.compareSync(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            { id: user.id, name: user.name, email: user.email },
            JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            success: true,
            token,
            message: "User logged in successfully",
        });
    });
}

module.exports = { register, login };