const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const complaintController = require('../controllers/complaintController');


router.post('/submit', upload.single('image'), complaintController.submitComplaint);
router.get('/all', complaintController.getAllComplaints);


router.put('/resolve/:id', complaintController.resolveComplaint); 

module.exports = router;