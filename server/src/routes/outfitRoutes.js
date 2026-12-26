const express = require('express');
const rateLimit = require('express-rate-limit');
const outfitController = require('../controllers/outfitController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validateMiddleware');
const { generateOutfitSchema, saveOutfitSchema } = require('../validators/outfitValidator');

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  message: { success: false, message: 'Too many outfit generation requests. Please wait a moment.' },
});

router.use(protect);

router.get('/', outfitController.getOutfits);
router.post('/generate', aiLimiter, validate(generateOutfitSchema), outfitController.generateOutfits);
router.post('/save', validate(saveOutfitSchema), outfitController.saveOutfit);
router.get('/:id', outfitController.getOutfitById);
router.delete('/:id', outfitController.deleteOutfit);

module.exports = router;
