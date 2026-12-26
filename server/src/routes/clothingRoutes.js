const express = require('express');
const rateLimit = require('express-rate-limit');
const clothingController = require('../controllers/clothingController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validateMiddleware');
const { upload } = require('../middleware/uploadMiddleware');
const { clothingSchema, updateClothingSchema } = require('../validators/clothingValidator');

const router = express.Router();

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { success: false, message: 'Too many AI recognition requests. Please wait a moment.' },
});

router.use(protect);

router.get('/', clothingController.getClothes);
router.post('/recognize', aiLimiter, upload.single('image'), clothingController.recognizeClothing);
router.post('/', upload.single('image'), validate(clothingSchema), clothingController.createClothing);
router.get('/:id', clothingController.getClothingById);
router.put('/:id', upload.single('image'), validate(updateClothingSchema), clothingController.updateClothing);
router.delete('/:id', clothingController.deleteClothing);

module.exports = router;
