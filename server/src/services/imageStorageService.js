const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const config = require('../config/env');

const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

/**
 * Image Storage Service Abstraction
 * Supports local disk storage in development and is structured for
 * Cloudinary or Supabase Storage in production.
 */
class ImageStorageService {
  constructor() {
    this.provider = config.imageStorageProvider || 'local';
  }

  async uploadImage(file, folder = 'wardrobe') {
    if (!file) {
      throw new Error('No image file provided');
    }

    if (this.provider === 'cloudinary' && config.imageStorageCredentials) {
      // Placeholder for Cloudinary SDK integration:
      // const cloudinary = require('cloudinary').v2;
      // Configure with config.imageStorageCredentials and upload buffer
      throw new Error('Cloudinary provider selected but SDK is not installed yet.');
    }

    if (this.provider === 'supabase' && config.imageStorageCredentials) {
      // Placeholder for Supabase Storage integration
      throw new Error('Supabase Storage provider selected but SDK is not installed yet.');
    }

    // Default local storage fallback for development
    const targetDir = path.join(UPLOADS_DIR, folder);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const ext = path.extname(file.originalname) || '.jpg';
    const filename = `${crypto.randomUUID()}${ext}`;
    const filepath = path.join(targetDir, filename);

    await fs.promises.writeFile(filepath, file.buffer);
    return `/uploads/${folder}/${filename}`;
  }

  async deleteImage(imageUrl) {
    if (!imageUrl) return;

    if (imageUrl.startsWith('/uploads/')) {
      const relativePath = imageUrl.replace(/^\/uploads\//, '');
      const filepath = path.join(UPLOADS_DIR, relativePath);
      if (fs.existsSync(filepath)) {
        await fs.promises.unlink(filepath).catch(() => {});
      }
    }
    // Cloud provider deletion hooks go here when configured
  }
}

module.exports = new ImageStorageService();
