const prisma = require('../config/db');
const asyncHandler = require('../utils/asyncHandler');

const getPreferences = asyncHandler(async (req, res) => {
  let preferences = await prisma.userPreference.findUnique({
    where: { userId: req.user.id },
  });

  if (!preferences) {
    preferences = await prisma.userPreference.create({
      data: { userId: req.user.id },
    });
  }

  res.status(200).json({
    success: true,
    preferences,
  });
});

const updatePreferences = asyncHandler(async (req, res) => {
  const preferences = await prisma.userPreference.upsert({
    where: { userId: req.user.id },
    update: req.body,
    create: {
      userId: req.user.id,
      ...req.body,
    },
  });

  res.status(200).json({
    success: true,
    message: 'Style preferences updated.',
    preferences,
  });
});

module.exports = { getPreferences, updatePreferences };
