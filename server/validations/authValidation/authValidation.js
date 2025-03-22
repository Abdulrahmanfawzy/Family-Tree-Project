import jwt from 'jsonwebtoken';

const authValidation = async (req, res, next) => {
  try {
    // Get authorization header
    const { authorization } = req.headers;
    
    // Check if authorization header exists
    if (!authorization) {
      return res.status(401).json({
        success: false,
        message: 'No authorization token provided'
      });
    }

    // Check if token starts with 'Bearer '
    if (!authorization.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Invalid authorization format. Use Bearer token'
      });
    }

    // Extract token from header
    const token = authorization.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token missing'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.key);
    
    // Attach decoded user info to request object
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Authentication failed',
      error: error.message
    });
  }
};

export default authValidation;