const outfitService = require('../src/services/outfitRecommendationService');

describe('OutfitRecommendationService', () => {
  const sampleWardrobe = [
    {
      id: 'top-1',
      name: 'White Oxford Shirt',
      category: 'Tops',
      subcategory: 'Shirts',
      primaryColor: 'White',
      pattern: 'Solid',
      style: 'Smart Casual',
    },
    {
      id: 'top-2',
      name: 'Black Oversized Tee',
      category: 'Tops',
      subcategory: 'T-shirts',
      primaryColor: 'Black',
      pattern: 'Solid',
      style: 'Casual',
    },
    {
      id: 'bot-1',
      name: 'Beige Chinos',
      category: 'Bottoms',
      subcategory: 'Chinos',
      primaryColor: 'Beige',
      pattern: 'Solid',
      style: 'Smart Casual',
    },
    {
      id: 'shoe-1',
      name: 'White Sneakers',
      category: 'Footwear',
      subcategory: 'Sneakers',
      primaryColor: 'White',
      pattern: 'Solid',
      style: 'Casual',
    },
  ];

  test('generates outfits strictly from user wardrobe', async () => {
    const result = await outfitService.generateOutfits({
      wardrobe: sampleWardrobe,
      occasion: 'Office',
      style: 'Smart Casual',
    });

    expect(result.outfits.length).toBeGreaterThan(0);
    const wardrobeIds = new Set(sampleWardrobe.map((i) => i.id));
    for (const outfit of result.outfits) {
      for (const item of outfit.items) {
        expect(wardrobeIds.has(item.id)).toBe(true);
      }
    }
  });

  test('respects anchorItemId when provided', async () => {
    const result = await outfitService.generateOutfits({
      wardrobe: sampleWardrobe,
      occasion: 'Casual',
      style: 'Casual',
      anchorItemId: 'top-2',
    });

    expect(result.outfits.length).toBeGreaterThan(0);
    expect(result.outfits[0].items.some((i) => i.id === 'top-2')).toBe(true);
  });

  test('returns helpful message when wardrobe lacks tops or bottoms', async () => {
    const result = await outfitService.generateOutfits({
      wardrobe: [sampleWardrobe[0]],
      occasion: 'Casual',
      style: 'Casual',
    });

    expect(result.outfits).toEqual([]);
    expect(result.message).toBeTruthy();
  });
});
