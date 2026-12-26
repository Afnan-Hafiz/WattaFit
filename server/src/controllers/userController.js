const bcrypt = require('bcryptjs');
const prisma = require('../config/db');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const imageStorageService = require('../services/imageStorageService');

const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, currentPassword, newPassword } = req.body;
  const updateData = {};

  if (name && name.trim().length >= 2) {
    updateData.name = name.trim();
  }

  if (req.file) {
    updateData.profileImage = await imageStorageService.uploadImage(req.file, 'profiles');
  }

  if (newPassword) {
    if (!currentPassword) {
      throw new AppError('Current password is required to set a new password.', 400);
    }
    const userRecord = await prisma.user.findUnique({ where: { id: req.user.id } });
    const isMatch = await bcrypt.compare(currentPassword, userRecord.passwordHash);
    if (!isMatch) {
      throw new AppError('Current password is incorrect.', 400);
    }
    if (newPassword.length < 8) {
      throw new AppError('New password must be at least 8 characters.', 400);
    }
    updateData.passwordHash = await bcrypt.hash(newPassword, 12);
  }

  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: updateData,
    select: {
      id: true,
      name: true,
      email: true,
      profileImage: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    user,
  });
});

const deleteAccount = asyncHandler(async (req, res) => {
  const clothingItems = await prisma.clothingItem.findMany({
    where: { userId: req.user.id },
    select: { imageUrl: true },
  });

  // Delete stored images
  await Promise.all(
    clothingItems.map((item) => imageStorageService.deleteImage(item.imageUrl))
  );

  // Cascade delete removes clothingItems, outfits, preferences, schedules
  await prisma.user.delete({ where: { id: req.user.id } });

  res.clearCookie('wattafit_token');
  res.status(200).json({
    success: true,
    message: 'Your account and all associated wardrobe data have been permanently deleted.',
  });
});

module.exports = {
  getProfile,
  updateProfile,
  deleteAccount,
};
