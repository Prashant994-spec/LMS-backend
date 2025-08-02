const express = require('express');
const router = express.Router();
const { getAllCourses } = require('../Controller/courseController');
const Course = require('../Models/Course')

router.get('/', getAllCourses);
router.post('/', async (req, res) => {
  try {
    const newCourse = new Course(req.body);
    await newCourse.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
