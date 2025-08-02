const Course = require('../Models/Course');

// @desc    Get all courses
// @route   GET /api/courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error });
  }
};
// Controller to handle POST /api/courses
exports.createCourse = async (req, res) => {
  try {
    const { title, description, instructor, duration } = req.body;
    const course = await Course.create({ title, description, instructor, duration });
    return res.status(201).json(course);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create course' });
  }
};
