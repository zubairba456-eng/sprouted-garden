const express = require('express');
const router = express.Router();
const { createSchedule, getUserSchedules, deleteSchedule, updateSchedule } = require('../controllers/scheduleController.js');
const { protect } = require('../middleware/authMiddleware.js'); // Security Guard Import Kiya

// Ab saare routes ke beech mein 'protect' laga diya hai
router.post('/create', protect, createSchedule);       
router.get('/user/:userId', protect, getUserSchedules); 
router.put('/update/:id', protect, updateSchedule);    
router.delete('/delete/:id', protect, deleteSchedule); 

module.exports = router;