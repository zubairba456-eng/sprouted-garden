const User = require('../models/user.js');
const jwt = require('jsonwebtoken');

// 1. Register User Function
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists!' });
        }

        const newUser = new User({ name, email, password });
        await newUser.save();

        console.log("Mubarak ho! registerUser function bilkul sahi pounch gaya.");
        return res.status(201).json({ message: 'User Registered Successfully!' });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// 2. Login User Function (With Token)
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(400).json({ message: 'Invalid Email or Password!' });
        }

        // Khufia token generate kar rahe hain user ID ke sath
        const token = jwt.sign(
            { id: user._id }, 
            process.env.JWT_SECRET, 
            { expiresIn: '30d' } // Token 30 din tak valid rahega
        );

        return res.status(200).json({
            message: 'Login Successful!',
            token, // Yeh secure token response mein ja raha hai
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// User Profile Fetch Karne Ka Function
const getUserProfile = async (req, res) => {
    try {
      // req.user humein authMiddleware se milega
      const user = await User.findById(req.user._id || req.user.id).select('-password'); 
      if (!user) {
        return res.status(404).json({ message: "User nahi mila!" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Server error!", error: error.message });
    }
  };

module.exports = { registerUser, loginUser, getUserProfile };