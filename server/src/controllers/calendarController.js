const prisma = require('../config/db');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

const getCalendar = asyncHandler(async (req, res) => {
  const schedules = await prisma.outfitSchedule.findMany({
    where: { userId: req.user.id },
    orderBy: { scheduledDate: 'asc' },
    include: {
      outfit: {
        include: {
          items: { include: { clothingItem: true } },
        },
      },
    },
  });

  res.status(200).json({
    success: true,
    schedules,
  });
});

const createSchedule = asyncHandler(async (req, res) => {
  const { outfitId, scheduledDate, notes } = req.body;

  const outfit = await prisma.outfit.findFirst({
    where: { id: outfitId, userId: req.user.id },
  });

  if (!outfit) {
    throw new AppError('Selected outfit was not found.', 404);
  }

  const schedule = await prisma.outfitSchedule.create({
    data: {
      userId: req.user.id,
      outfitId,
      scheduledDate: new Date(scheduledDate),
      notes: notes || null,
    },
    include: {
      outfit: {
        include: {
          items: { include: { clothingItem: true } },
        },
      },
    },
  });

  res.status(201).json({
    success: true,
    message: 'Outfit scheduled.',
    schedule,
  });
});

const updateSchedule = asyncHandler(async (req, res) => {
  const existing = await prisma.outfitSchedule.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });

  if (!existing) {
    throw new AppError('Scheduled outfit not found.', 404);
  }

  const schedule = await prisma.outfitSchedule.update({
    where: { id: existing.id },
    data: {
      ...(req.body.outfitId ? { outfitId: req.body.outfitId } : {}),
      ...(req.body.scheduledDate ? { scheduledDate: new Date(req.body.scheduledDate) } : {}),
      ...(req.body.notes !== undefined ? { notes: req.body.notes } : {}),
    },
    include: {
      outfit: {
        include: {
          items: { include: { clothingItem: true } },
        },
      },
    },
  });

  res.status(200).json({
    success: true,
    message: 'Schedule updated.',
    schedule,
  });
});

const deleteSchedule = asyncHandler(async (req, res) => {
  const existing = await prisma.outfitSchedule.findFirst({
    where: { id: req.params.id, userId: req.user.id },
  });

  if (!existing) {
    throw new AppError('Scheduled outfit not found.', 404);
  }

  await prisma.outfitSchedule.delete({ where: { id: existing.id } });

  res.status(200).json({
    success: true,
    message: 'Outfit removed from calendar.',
  });
});

module.exports = {
  getCalendar,
  createSchedule,
  updateSchedule,
  deleteSchedule,
};
