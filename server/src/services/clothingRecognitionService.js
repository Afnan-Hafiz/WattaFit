const config = require('../config/env');

/**
 * AI Clothing Recognition Service
 * Uses a vision-capable LLM when AI_API_KEY is configured.
 * Gracefully falls back to manual entry mode when no key is present.
 */
class ClothingRecognitionService {
  isConfigured() {
    return Boolean(
      config.aiApiKey &&
      config.aiApiKey !== 'YOUR_AI_API_KEY' &&
      config.aiApiKey.trim().length > 10
    );
  }

  async recognizeClothing(imageBuffer, mimeType) {
    if (!this.isConfigured()) {
      return {
        aiAvailable: false,
        message: 'AI recognition is not configured. Please fill in the clothing details manually.',
        suggestions: null,
      };
    }

    try {
      const base64Image = imageBuffer.toString('base64');
      const dataUrl = `data:${mimeType};base64,${base64Image}`;

      const prompt = `Analyze this clothing item image and return ONLY valid JSON with these exact keys:
{
  "name": "short descriptive item name",
  "category": "one of: Tops, Bottoms, Outerwear, Footwear, Accessories",
  "subcategory": "e.g. T-shirts, Shirts, Hoodies, Sweaters, Polos, Jeans, Chinos, Trousers, Shorts, Joggers, Jackets, Coats, Blazers, Sneakers, Boots, Loafers, Formal shoes, Sandals, Watches, Belts, Caps, Bags",
  "primaryColor": "main color name",
  "secondaryColor": "secondary color name or null",
  "pattern": "one of: Solid, Striped, Plaid, Checked, Floral, Graphic, Textured",
  "style": "one of: Minimalist, Streetwear, Old Money, Smart Casual, Vintage, Formal, Casual",
  "season": "one of: All-Season, Spring/Summer, Fall/Winter"
}`;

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
              role: 'user',
              content: [
                { type: 'text', text: prompt },
                { type: 'image_url', image_url: { url: dataUrl } },
              ],
            },
          ],
          max_tokens: 300,
          response_format: { type: 'json_object' },
        }),
      });

      if (!response.ok) {
        throw new Error(`AI API returned status ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      const parsed = JSON.parse(content);

      return {
        aiAvailable: true,
        suggestions: parsed,
      };
    } catch (err) {
      console.error('[ClothingRecognitionService] Recognition failed:', err.message);
      return {
        aiAvailable: false,
        message: 'AI recognition could not process this image. Please enter details manually.',
        suggestions: null,
      };
    }
  }
}

module.exports = new ClothingRecognitionService();
