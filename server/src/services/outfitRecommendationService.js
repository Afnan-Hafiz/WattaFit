const config = require('../config/env');

const NEUTRAL_COLORS = new Set([
  'black', 'white', 'gray', 'grey', 'beige', 'cream', 'ivory',
  'navy', 'tan', 'khaki', 'brown', 'charcoal', 'off-white', 'olive',
]);

const COMPLEMENTARY_PAIRS = [
  ['navy', 'beige'], ['navy', 'white'], ['navy', 'tan'], ['navy', 'gray'],
  ['black', 'white'], ['black', 'gray'], ['black', 'beige'], ['black', 'olive'],
  ['olive', 'beige'], ['olive', 'white'], ['olive', 'black'], ['olive', 'cream'],
  ['brown', 'cream'], ['brown', 'beige'], ['brown', 'white'], ['brown', 'navy'],
  ['burgundy', 'navy'], ['burgundy', 'beige'], ['burgundy', 'gray'],
  ['blue', 'white'], ['blue', 'beige'], ['blue', 'gray'], ['blue', 'khaki'],
];

const OCCASION_STYLE_MAP = {
  Casual: ['Casual', 'Streetwear', 'Minimalist', 'Vintage'],
  University: ['Casual', 'Streetwear', 'Minimalist', 'Smart Casual'],
  Office: ['Smart Casual', 'Minimalist', 'Old Money', 'Formal'],
  Date: ['Smart Casual', 'Old Money', 'Minimalist', 'Casual'],
  Party: ['Streetwear', 'Smart Casual', 'Vintage', 'Casual'],
  Wedding: ['Formal', 'Old Money', 'Smart Casual'],
  Travel: ['Casual', 'Minimalist', 'Streetwear'],
  Formal: ['Formal', 'Old Money'],
};

const normalize = (str) => (str || '').trim().toLowerCase();

const isNeutral = (color) => NEUTRAL_COLORS.has(normalize(color));

function scoreColorHarmony(colors) {
  const valid = colors.map(normalize).filter(Boolean);
  if (valid.length < 2) return 10;

  let score = 0;
  const unique = [...new Set(valid)];

  // Reward neutral-anchored palettes
  const neutralCount = unique.filter(isNeutral).length;
  score += neutralCount * 6;

  // Check complementary pairs
  for (let i = 0; i < unique.length; i++) {
    for (let j = i + 1; j < unique.length; j++) {
      const a = unique[i];
      const b = unique[j];
      const isPair = COMPLEMENTARY_PAIRS.some(
        ([x, y]) => (x === a && y === b) || (x === b && y === a)
      );
      if (isPair) score += 8;
      if (a === b) score += 3; // monochrome harmony
    }
  }

  // Penalize too many loud non-neutral colors
  const nonNeutralCount = unique.filter((c) => !isNeutral(c)).length;
  if (nonNeutralCount > 2) score -= (nonNeutralCount - 2) * 10;

  return score;
}

function scorePatternCompatibility(items) {
  const nonSolid = items.filter(
    (item) => normalize(item.pattern) && normalize(item.pattern) !== 'solid'
  );
  if (nonSolid.length <= 1) return 12;
  if (nonSolid.length === 2) return -8;
  return -20;
}

function scoreStyleAndOccasion(items, targetOccasion, targetStyle, preferences) {
  let score = 0;
  const compatibleStyles = OCCASION_STYLE_MAP[targetOccasion] || [targetStyle];

  for (const item of items) {
    if (normalize(item.style) === normalize(targetStyle)) {
      score += 12;
    } else if (compatibleStyles.some((s) => normalize(s) === normalize(item.style))) {
      score += 6;
    }

    // User preferences integration
    if (preferences) {
      if (preferences.favoriteColors?.some((c) => normalize(c) === normalize(item.primaryColor))) {
        score += 5;
      }
      if (preferences.avoidedColors?.some((c) => normalize(c) === normalize(item.primaryColor))) {
        score -= 25;
      }
      if (preferences.preferredStyles?.some((s) => normalize(s) === normalize(item.style))) {
        score += 4;
      }
    }
  }

  // Footwear appropriateness check
  const footwear = items.find((i) => i.category === 'Footwear');
  if (footwear) {
    const sub = normalize(footwear.subcategory);
    if ((targetOccasion === 'Formal' || targetOccasion === 'Wedding') && sub.includes('sandal')) {
      score -= 25;
    }
    if (targetOccasion === 'Formal' && (sub.includes('formal') || sub.includes('loafer'))) {
      score += 10;
    }
  }

  return score;
}

function scoreWeather(items, weather) {
  if (!weather) return 0;
  const w = normalize(weather);
  let score = 0;

  const hasOuterwear = items.some((i) => i.category === 'Outerwear');
  if ((w.includes('cold') || w.includes('cool') || w.includes('rain')) && hasOuterwear) {
    score += 12;
  }
  if ((w.includes('hot') || w.includes('warm')) && hasOuterwear) {
    score -= 10;
  }
  return score;
}

function buildRuleBasedExplanation(items, occasion, style) {
  const itemNames = items.map((i) => i.name).join(', ');
  const colors = [...new Set(items.map((i) => i.primaryColor).filter(Boolean))];
  const colorText = colors.length > 1
    ? `balances ${colors.slice(0, -1).join(', ')} with ${colors[colors.length - 1]}`
    : `uses a cohesive ${colors[0] || 'neutral'} palette`;

  return `This ${style.toLowerCase()} combination (${itemNames}) ${colorText} for a ${occasion.toLowerCase()} setting while keeping patterns clean and proportions balanced.`;
}

class OutfitRecommendationService {
  /**
   * Generate outfit recommendations strictly from the user's own wardrobe.
   */
  async generateOutfits({
    wardrobe,
    occasion,
    style,
    anchorItemId = null,
    weather = null,
    preferences = null,
    excludeCombinations = [],
    limit = 3,
  }) {
    if (!wardrobe || wardrobe.length < 2) {
      return {
        outfits: [],
        message: 'Add at least a top and a bottom (or footwear) to your wardrobe to generate outfits.',
      };
    }

    const tops = wardrobe.filter((i) => i.category === 'Tops');
    const bottoms = wardrobe.filter((i) => i.category === 'Bottoms');
    const footwear = wardrobe.filter((i) => i.category === 'Footwear');
    const outerwear = wardrobe.filter((i) => i.category === 'Outerwear');
    const accessories = wardrobe.filter((i) => i.category === 'Accessories');

    if (tops.length === 0 || bottoms.length === 0) {
      return {
        outfits: [],
        message: 'You need at least one Top and one Bottom in your wardrobe to build an outfit.',
      };
    }

    const anchorItem = anchorItemId
      ? wardrobe.find((i) => i.id === anchorItemId)
      : null;

    const candidates = [];
    const excludedSet = new Set(
      excludeCombinations.map((ids) => [...ids].sort().join('|'))
    );

    const shoePool = footwear.length > 0 ? footwear : [null];
    const outerPool = outerwear.length > 0 && (normalize(weather).includes('cold') || normalize(weather).includes('cool') || outerwear.length > 0)
      ? [null, ...outerwear.slice(0, 3)]
      : [null];

    for (const top of tops) {
      for (const bottom of bottoms) {
        for (const shoe of shoePool) {
          for (const outer of outerPool) {
            const items = [top, bottom, shoe, outer].filter(Boolean);

            if (anchorItem && !items.some((i) => i.id === anchorItem.id)) {
              continue;
            }

            // Optionally attach 1 matching accessory if anchor is accessory or for polish
            if (anchorItem?.category === 'Accessories' && !items.some((i) => i.id === anchorItem.id)) {
              items.push(anchorItem);
            } else if (accessories.length > 0 && candidates.length % 2 === 0) {
              items.push(accessories[0]);
            }

            const signature = items.map((i) => i.id).sort().join('|');
            if (excludedSet.has(signature)) continue;

            const colorScore = scoreColorHarmony(items.map((i) => i.primaryColor));
            const patternScore = scorePatternCompatibility(items);
            const styleScore = scoreStyleAndOccasion(items, occasion, style, preferences);
            const weatherScore = scoreWeather(items, weather);

            const totalScore = colorScore + patternScore + styleScore + weatherScore;

            candidates.push({
              items,
              score: totalScore,
              signature,
            });
          }
        }
      }
    }

    candidates.sort((a, b) => b.score - a.score);

    // Pick diverse top outfits (avoid repeating the exact same top+bottom)
    const selected = [];
    const seenCore = new Set();

    for (const candidate of candidates) {
      const coreKey = candidate.items
        .filter((i) => i.category === 'Tops' || i.category === 'Bottoms')
        .map((i) => i.id)
        .sort()
        .join('|');

      if (!seenCore.has(coreKey) || selected.length < limit) {
        if (!seenCore.has(coreKey)) {
          seenCore.add(coreKey);
          selected.push(candidate);
        }
      }
      if (selected.length >= limit) break;
    }

    const results = await Promise.all(
      selected.map(async (entry, idx) => {
        const explanation = await this.enrichExplanation(
          entry.items,
          occasion,
          style,
          weather
        );

        return {
          tempId: `gen-${Date.now()}-${idx}`,
          name: `${style} ${occasion} Fit #${idx + 1}`,
          occasion,
          style,
          score: entry.score,
          explanation,
          items: entry.items,
        };
      })
    );

    return {
      outfits: results,
      message: results.length === 0 ? 'No matching outfit combinations found.' : null,
    };
  }

  async enrichExplanation(items, occasion, style, weather) {
    const fallback = buildRuleBasedExplanation(items, occasion, style);

    if (!config.aiApiKey || config.aiApiKey === 'YOUR_AI_API_KEY') {
      return fallback;
    }

    try {
      const itemList = items
        .map((i) => `${i.name} (${i.primaryColor} ${i.subcategory}, ${i.pattern})`)
        .join(', ');

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.aiApiKey}`,
        },
        body: JSON.stringify({
          model: config.aiModel || 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a concise, modern fashion stylist for WattaFit. Explain in 2 sentences why this outfit works.',
            },
            {
              role: 'user',
              content: `Occasion: ${occasion}. Style: ${style}. Weather: ${weather || 'Any'}. Items: ${itemList}.`,
            },
          ],
          max_tokens: 110,
        }),
      });

      if (!response.ok) return fallback;
      const data = await response.json();
      return data.choices?.[0]?.message?.content?.trim() || fallback;
    } catch {
      return fallback;
    }
  }
}

module.exports = new OutfitRecommendationService();
