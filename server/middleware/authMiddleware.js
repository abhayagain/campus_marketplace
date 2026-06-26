const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    // 1. Get the token from the header of the request
    // Standard practice is sending it in a header named "Authorization" like this: "Bearer <token>"
    const authHeader = req.header('Authorization');

    // 2. If there is no token, deny access
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'No token, authorization denied' });
    }

    try {
        // 3. Extract the token (remove the "Bearer " part)
        const token = authHeader.split(' ')[1];

        // 4. Verify the token using our secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Attach the user's ID to the request so the next function knows who they are
        req.user = decoded.userId;
        
        // 6. Move on to the actual route the user was trying to access
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};