const prisma = require('../config/db');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const outfitRecommendationService = require('../services/outfitRecommendationService');

const generateOutfits = asyncHandler(async (req, res) => {
  const { occasion, style, anchorItemId, weather, excludeCombinations } = req.body;

  const [wardrobe, preferences] = await Promise.all([
    prisma.clothingItem.findMany({ where: { userId: req.user.id } }),
    prisma.userPreference.findUnique({ where: { userId: req.user.id } }),
  ]);

  const result = await outfitRecommendationService.generateOutfits({
    wardrobe,
    occasion,
    style,
    anchorItemId,
    weather,
    preferences,
    excludeCombinations,
  });

  res.status(200).json({
    success: true,
    ...result,
  });
});

const saveOutfit = asyncHandler(async (req, res) => {
  const { name, occasion, style, explanation, clothingItemIds } = req.body;

  // Verify all clothing items belong to the authenticated user
  const ownedItems = await prisma.clothingItem.findMany({
    where: {
      id: { in: clothingItemIds },
      userId: req.user.id,
    },
  });

  if (ownedItems.length !== clothingItemIds.length) {
    throw new AppError('One or more selected clothing items were not found in your wardrobe.', 400);
  }

  const outfit = await prisma.outfit.create({
    data: {
      userId: req.user.id,
      name,
      occasion,
      style,
      explanation,
      items: {
        create: clothingItemIds.map((clothingItemId) => ({ clothingItemId })),
      },
    },
    include: {
      items: {
        include: { clothingItem: true },
      },
    },
  });

  res.status(201).json({
    success: true,
    message: 'Outfit saved to your collection.',
    outfit,
  });
});

const getOutfits = asyncHandler(async (req, res) => {
  const outfits = await prisma.outfit.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      items: {
        include: { clothingItem: true },
      },
    },
  });

  res.status(200).json({
    success: true,
    count: outfits.length,
    outfits,
  });
});

const getOutfitById = asyncHandler(async (req, res) => {
  const outfit = await prisma.outfit.findFirst({
    where: { id: req.params.id, userId: req.user.id },
    include: {
      items: {
        include: { clothingItem: true },
      },
    },
  });

  if (!outfit) {
    throw new AppError('Outfit not found.', 404);
  }

  res.status(200).json({
    success: true,
    outfit,
  });
});

const deleteOutfit = asyncHandler(async (req, res) => {
  const existing = await prisma.outfit.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });

  if (!existing) {
    throw new AppError('Outfit not found.', 404);
  }

  await prisma.outfit.delete({ where: { id: existing.id } });

  res.status(200).json({
    success: true,
    message: 'Outfit deleted.',
  });
});

module.exports = {
  generateOutfits,
  saveOutfit,
  getOutfits,
  getOutfitById,
  deleteOutfit,
};
