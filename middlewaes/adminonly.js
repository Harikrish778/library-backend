const adminOnly = (req, res, next) => {
    if (req.payload && req.payload.role === 'admin') {
        next()
    } else {
        res.status(403).json({ message: 'Access denied: Admins only' });
    }
};

module.exports = adminOnly;
