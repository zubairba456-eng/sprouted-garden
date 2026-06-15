const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
    let token;

    // Check karte hain ke request ke headers mein token aaya hai ya nahi
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Header se 'Bearer' mita kar sirf khali token nikalte hain
            token = req.headers.authorization.split(' ')[1];

            // Token ko verify karte hain secret key ke sath
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // User ki ID ko request object mein attach kar dete hain
            req.user = { id: decoded.id };

            // Agla kaam chalne do (Controller par bhejo)
            next();
        } catch (error) {
            return res.status(401).json({ message: 'Not Authorized, Token Failed!' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not Authorized, No Token Found!' });
    }
};

module.exports = { protect };