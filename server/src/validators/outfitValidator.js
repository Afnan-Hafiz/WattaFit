const { z } = require('zod');

const generateOutfitSchema = z.object({
  occasion: z.string().trim().min(1, 'Occasion is required'),
  style: z.string().trim().min(1, 'Preferred style is required'),
  anchorItemId: z.string().optional().nullable(),
  weather: z.string().optional().nullable(),
  excludeCombinations: z.array(z.array(z.string())).optional().default([]),
});

const saveOutfitSchema = z.object({
  name: z.string().trim().min(2, 'Outfit name is required').max(100),
  occasion: z.string().trim().min(1),
  style: z.string().trim().min(1),
  explanation: z.string().trim().min(1),
  clothingItemIds: z.array(z.string()).min(2, 'An outfit must include at least 2 items'),
});

const preferencesSchema = z.object({
  preferredStyles: z.array(z.string()).optional().default([]),
  favoriteColors: z.array(z.string()).optional().default([]),
  avoidedColors: z.array(z.string()).optional().default([]),
  preferredFit: z.string().optional().default('Regular'),
  preferredOccasions: z.array(z.string()).optional().default([]),
});

const scheduleSchema = z.object({
  outfitId: z.string().min(1, 'Outfit is required'),
  scheduledDate: z.string().min(1, 'Date is required'),
  notes: z.string().max(300).optional().nullable(),
});

module.exports = {
  generateOutfitSchema,
  saveOutfitSchema,
  preferencesSchema,
  scheduleSchema,
};
