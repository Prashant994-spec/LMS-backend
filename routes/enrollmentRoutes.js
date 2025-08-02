const express = require('express');
const router = express.Router();
const { getMyEnrollments, createEnrollment } = require('../Controller/enrollmentController');

router.get('/me', getMyEnrollments);
router.post('/', createEnrollment);

module.exports = router;
