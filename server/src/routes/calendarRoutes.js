const express = require('express');
const calendarController = require('../controllers/calendarController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validateMiddleware');
const { scheduleSchema } = require('../validators/outfitValidator');

const router = express.Router();

router.use(protect);
router.get('/', calendarController.getCalendar);
router.post('/', validate(scheduleSchema), calendarController.createSchedule);
router.put('/:id', calendarController.updateSchedule);
router.delete('/:id', calendarController.deleteSchedule);

module.exports = router;
