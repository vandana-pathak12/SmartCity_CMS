const db = require('../config/db');
const axios = require('axios'); 

exports.submitComplaint = async (req, res) => {
    try {
        const { user_id, description, latitude, longitude } = req.body;
        const image_url = req.file ? req.file.filename : null;

      
        const sql = `INSERT INTO complaints (user_id, description, image_url, latitude, longitude) VALUES (?, ?, ?, ?, ?)`;
        const [result] = await db.execute(sql, [user_id || 1, description, image_url, latitude || 0, longitude || 0]);
        const complaintId = result.insertId;

      
        try {
            const aiRes = await axios.post('http://localhost:8000/analyze', { description });
            const { category, priority, confidence } = aiRes.data;

            
            await db.execute(
                `INSERT INTO ai_analysis (complaint_id, predicted_category, priority_level, confidence_score) VALUES (?, ?, ?, ?)`,
                [complaintId, category, priority, confidence]
            );
            
            
            await db.execute(`UPDATE complaints SET status = 'Pending' WHERE id = ?`, [complaintId]);

        } catch (aiError) {
            console.log("AI Engine not responding. Only saving raw data.");
        }

        res.status(201).json({ message: "Success", complaintId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllComplaints = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM complaints');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.resolveComplaint = async (req, res) => {
    try {
        const { id } = req.params; // URL से ID लेना (e.g., /resolve/101)
        
        const sql = `UPDATE complaints SET status = 'Resolved' WHERE id = ?`;
        await db.execute(sql, [id]);

        res.status(200).json({ message: "Complaint marked as Resolved!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};