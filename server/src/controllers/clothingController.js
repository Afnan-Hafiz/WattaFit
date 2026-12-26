const prisma = require('../config/db');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const imageStorageService = require('../services/imageStorageService');
const clothingRecognitionService = require('../services/clothingRecognitionService');

const getClothes = asyncHandler(async (req, res) => {
  const { category, color, style, search, sort = 'newest' } = req.query;

  const where = {
    userId: req.user.id,
    ...(category && category !== 'All' ? { category } : {}),
    ...(style && style !== 'All' ? { style } : {}),
    ...(color && color !== 'All'
      ? {
          OR: [
            { primaryColor: { contains: color, mode: 'insensitive' } },
            { secondaryColor: { contains: color, mode: 'insensitive' } },
          ],
        }
      : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { subcategory: { contains: search, mode: 'insensitive' } },
            { primaryColor: { contains: search, mode: 'insensitive' } },
            { description: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const items = await prisma.clothingItem.findMany({
    where,
    orderBy: { createdAt: sort === 'oldest' ? 'asc' : 'desc' },
  });

  res.status(200).json({
    success: true,
    count: items.length,
    items,
  });
});

const getClothingById = asyncHandler(async (req, res) => {
  const item = await prisma.clothingItem.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });

  if (!item) {
    throw new AppError('Clothing item not found.', 404);
  }

  res.status(200).json({
    success: true,
    item,
  });
});

const createClothing = asyncHandler(async (req, res) => {
  let imageUrl = req.body.imageUrl;

  if (req.file) {
    imageUrl = await imageStorageService.uploadImage(req.file, 'wardrobe');
  }

  if (!imageUrl) {
    throw new AppError('Please upload an image for this clothing item.', 400);
  }

  const item = await prisma.clothingItem.create({
    data: {
      userId: req.user.id,
      name: req.body.name,
      category: req.body.category,
      subcategory: req.body.subcategory,
      primaryColor: req.body.primaryColor,
      secondaryColor: req.body.secondaryColor || null,
      pattern: req.body.pattern || 'Solid',
      style: req.body.style,
      season: req.body.season || 'All-Season',
      description: req.body.description || null,
      imageUrl,
    },
  });

  res.status(201).json({
    success: true,
    message: 'Clothing item added to your wardrobe.',
    item,
  });
});

const updateClothing = asyncHandler(async (req, res) => {
  const existing = await prisma.clothingItem.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });

  if (!existing) {
    throw new AppError('Clothing item not found.', 404);
  }

  let imageUrl = existing.imageUrl;
  if (req.file) {
    imageUrl = await imageStorageService.uploadImage(req.file, 'wardrobe');
    await imageStorageService.deleteImage(existing.imageUrl);
  }

  const item = await prisma.clothingItem.update({
    where: { id: existing.id },
    data: {
      ...req.body,
      imageUrl,
    },
  });

  res.status(200).json({
    success: true,
    message: 'Clothing item updated.',
    item,
  });
});

const deleteClothing = asyncHandler(async (req, res) => {
  const existing = await prisma.clothingItem.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });

  if (!existing) {
    throw new AppError('Clothing item not found.', 404);
  }

  await prisma.clothingItem.delete({ where: { id: existing.id } });
  await imageStorageService.deleteImage(existing.imageUrl);

  res.status(200).json({
    success: true,
    message: 'Clothing item removed from your wardrobe.',
  });
});

const recognizeClothing = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('Please upload an image to analyze.', 400);
  }

  const imageUrl = await imageStorageService.uploadImage(req.file, 'wardrobe');
  const recognition = await clothingRecognitionService.recognizeClothing(
    req.file.buffer,
    req.file.mimetype
  );

  res.status(200).json({
    success: true,
    imageUrl,
    ...recognition,
  });
});

module.exports = {
  getClothes,
  getClothingById,
  createClothing,
  updateClothing,
  deleteClothing,
  recognizeClothing,
};
