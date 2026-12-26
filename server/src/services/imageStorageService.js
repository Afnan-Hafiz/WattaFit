const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const config = require('../config/env');

const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

/**
 * Neon Object Storage (S3-compatible) client.
 * Mirrors CitizenDesk's storage setup: forcePathStyle: true is required by Neon.
 */
const isS3Configured = Boolean(
  config.awsAccessKeyId &&
  config.awsSecretAccessKey &&
  config.awsEndpointUrlS3
);

const s3Client = isS3Configured
  ? new S3Client({
      region: config.awsRegion || 'auto',
      endpoint: config.awsEndpointUrlS3,
      credentials: {
        accessKeyId: config.awsAccessKeyId,
        secretAccessKey: config.awsSecretAccessKey,
      },
      forcePathStyle: true,
    })
  : null;

const BUCKET = config.s3Bucket || 'wattafit-wardrobe';

class ImageStorageService {
  isCloudEnabled() {
    return isS3Configured;
  }

  async uploadImage(file, folder = 'wardrobe') {
    if (!file) {
      throw new Error('No image file provided');
    }

    const ext = path.extname(file.originalname) || '.jpg';
    const key = `${folder}/${crypto.randomUUID()}${ext}`;

    if (s3Client) {
      await s3Client.send(
        new PutObjectCommand({
          Bucket: BUCKET,
          Key: key,
          Body: file.buffer,
          ContentType: file.mimetype,
        })
      );

      // Return a signed URL for immediate display (or store the S3 key)
      const signedUrl = await getSignedUrl(
        s3Client,
        new GetObjectCommand({ Bucket: BUCKET, Key: key }),
        { expiresIn: 60 * 60 * 24 * 7 }
      );
      return signedUrl;
    }

    // Local disk fallback when Neon Object Storage env vars are not yet configured
    const targetDir = path.join(UPLOADS_DIR, folder);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const filepath = path.join(UPLOADS_DIR, key);
    await fs.promises.writeFile(filepath, file.buffer);
    return `/uploads/${key}`;
  }

  async deleteImage(imageUrl) {
    if (!imageUrl) return;

    if (s3Client && !imageUrl.startsWith('/uploads/')) {
      try {
        const url = new URL(imageUrl);
        const key = url.pathname.replace(new RegExp(`^/${BUCKET}/`), '').replace(/^\//, '');
        if (key) {
          await s3Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
        }
      } catch {
        // Ignore malformed URLs
      }
      return;
    }

    if (imageUrl.startsWith('/uploads/')) {
      const relativePath = imageUrl.replace(/^\/uploads\//, '');
      const filepath = path.join(UPLOADS_DIR, relativePath);
      if (fs.existsSync(filepath)) {
        await fs.promises.unlink(filepath).catch(() => {});
      }
    }
  }
}

module.exports = new ImageStorageService();
