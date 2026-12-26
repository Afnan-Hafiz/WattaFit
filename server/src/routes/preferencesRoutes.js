const express = require('express');
const preferencesController = require('../controllers/preferencesController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validateMiddleware');
const { preferencesSchema } = require('../validators/outfitValidator');

const router = express.Router();

router.use(protect);
router.get('/', preferencesController.getPreferences);
router.put('/', validate(preferencesSchema), preferencesController.updatePreferences);

module.exports = router;
