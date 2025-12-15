const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const token = req.header('Authorization');
    
    if (!token) {
        return res.status(401).json({ msg: "No token, authorization denied" });
    }

    try {
        // Remove "Bearer " if present
        const tokenString = token.replace("Bearer ", "");
        
        const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);
        req.user = decoded.id; // Store User ID
        next();
    } catch (e) {
        res.status(400).json({ msg: "Token is not valid" });
    }
};

module.exports = authMiddleware;