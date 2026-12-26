const jwt = require('jsonwebtoken');
const config = require('../config/env');
const prisma = require('../config/db');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

let jwksCache = null;

async function verifyNeonAuthToken(token) {
  if (!config.neonAuthJwksUrl) return null;
  const { createRemoteJWKSet, jwtVerify } = await import('jose');
  if (!jwksCache) {
    jwksCache = createRemoteJWKSet(new URL(config.neonAuthJwksUrl));
  }
  const { payload } = await jwtVerify(token, jwksCache);
  return payload;
}

const protect = asyncHandler(async (req, res, next) => {
  let token = req.cookies?.wattafit_token || req.cookies?.['__Secure-neon-auth.session_token'];

  if (!token && req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new AppError('Authentication required. Please log in.', 401);
  }

  let userId = null;

  // 1. Try Neon Auth JWKS verification if NEON_AUTH_JWKS_URL is configured
  if (config.neonAuthJwksUrl) {
    try {
      const payload = await verifyNeonAuthToken(token);
      if (payload?.sub) {
        userId = payload.sub;
      }
    } catch {
      // Fall through to local JWT check
    }
  }

  // 2. Local JWT verification
  if (!userId) {
    try {
      const decoded = jwt.verify(token, config.jwtSecret);
      userId = decoded.id;
    } catch {
      throw new AppError('Invalid or expired session. Please log in again.', 401);
    }
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      profileImage: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new AppError('User account no longer exists.', 401);
  }

  req.user = user;
  next();
});

module.exports = { protect };
