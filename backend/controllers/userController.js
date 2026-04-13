const db = require('../config/db');

// --- REGISTER ---
exports.register = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;
        const sql = `INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)`;
        await db.execute(sql, [name, email, password, phone]);
        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// --- LOGIN ---
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const sql = `SELECT id, name, email, phone FROM users WHERE email = ? AND password = ?`;
        const [rows] = await db.execute(sql, [email, password]);

        if (rows.length > 0) {
            res.status(200).json({ user: rows[0] });
        } else {
            res.status(401).json({ error: "Invalid credentials" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};