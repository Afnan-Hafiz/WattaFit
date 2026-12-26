const express = require('express');
const userController = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect);
router.get('/profile', userController.getProfile);
router.put('/profile', upload.single('profileImage'), userController.updateProfile);
router.delete('/account', userController.deleteAccount);

module.exports = router;
