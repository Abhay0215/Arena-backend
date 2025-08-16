    const jwt = require('jsonwebtoken');

    const authorizeRoles = (allowedRoles) => (req, res, next) => {
       const token = req.headers.authorization?.split(' ')[1]; 
        if (!token) {
           return res.status(401).json({ message: 'No token provided' });
        }

         try {
           const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
           req.user = decoded;

          if (!allowedRoles.includes(req.user.role)) {
               return res.status(403).json({ message: 'Forbidden: Insufficient role' });
           }
           next();
        } catch (error) {
            return res.status(401).json({ message: 'Invalid token' });
        }
    };
    module.exports = authorizeRoles;