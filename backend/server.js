// const express = require('express');
// const cors = require('cors');
// const path = require('path');
// require('dotenv').config();

// const complaintRoutes = require('./routes/complaintRoutes');

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Makes images accessible via URL

// // API Routes
// app.use('/api/complaints', complaintRoutes);

// // Add this in backend/server.js
// const userController = require('./controllers/userController');
// app.post('/api/register', userController.register);
// app.post('/api/login', userController.login);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//     console.log(`Backend Server running on port ${PORT}`);
// });
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Controller को इम्पोर्ट करें
const userController = require('./controllers/userController');

// रूट्स (चेक करें कि userController.register और login यहाँ सही से लिखे हैं)
app.post('/api/register', userController.register);
app.post('/api/login', userController.login);

// शिकायत वाले रूट्स (जो हमने पहले बनाए थे)
const complaintRoutes = require('./routes/complaintRoutes');
app.use('/api/complaints', complaintRoutes);

app.listen(5000, () => {
    console.log("✅ Backend Server running on port 5000");
});