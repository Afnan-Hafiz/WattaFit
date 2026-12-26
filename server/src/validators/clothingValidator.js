const { z } = require('zod');

const clothingSchema = z.object({
  name: z.string().trim().min(2, 'Item name is required').max(100),
  category: z.enum(['Tops', 'Bottoms', 'Outerwear', 'Footwear', 'Accessories']),
  subcategory: z.string().trim().min(1, 'Subcategory is required').max(60),
  primaryColor: z.string().trim().min(1, 'Primary color is required').max(40),
  secondaryColor: z.string().trim().max(40).optional().nullable(),
  pattern: z.string().trim().max(40).optional().default('Solid'),
  style: z.string().trim().min(1, 'Style is required').max(40),
  season: z.string().trim().max(40).optional().default('All-Season'),
  description: z.string().trim().max(500).optional().nullable(),
  imageUrl: z.string().trim().min(1, 'Image is required').optional(),
});

const updateClothingSchema = clothingSchema.partial();

module.exports = { clothingSchema, updateClothingSchema };
