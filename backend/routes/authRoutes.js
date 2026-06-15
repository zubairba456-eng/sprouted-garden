const express = require('express');
const router = express.Router();

// Direct destructuring ke sath controller functions ko nikal rahe hain
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Ab hum direct bina kisi authController object ke seedha functions check karenge
if (!registerUser) {
    console.log("❌ SATEYANAS! registerUser function routes tak pounch hi nahi raha!");
} else {
    console.log("✅ Mubarak ho! registerUser function bilkul sahi pounch gaya.");
}

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);

module.exports = router;