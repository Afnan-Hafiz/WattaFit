const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config();

module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'dev_fallback_secret_change_in_production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  neonAuthBaseUrl: process.env.NEON_AUTH_BASE_URL || '',
  neonAuthJwksUrl: process.env.NEON_AUTH_JWKS_URL || '',
  neonAuthCookieSecret: process.env.NEON_AUTH_COOKIE_SECRET || '',
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  awsEndpointUrlS3: process.env.AWS_ENDPOINT_URL_S3 || '',
  awsRegion: process.env.AWS_REGION || 'auto',
  s3Bucket: process.env.S3_BUCKET || 'wattafit-wardrobe',
  aiApiKey: process.env.AI_API_KEY || '',
  aiModel: process.env.AI_MODEL || 'gpt-4o-mini',
};
