import jwt from 'jsonwebtoken';

/**
 * Generates a signed JSON Web Token (JWT) with user ID payload.
 * @param {string} id - User Mongoose ObjectID
 * @returns {string} - Signed JWT String
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'wellsync_secret_key_default', {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

export default generateToken;
