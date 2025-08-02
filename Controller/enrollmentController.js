const Enrollment = require('../Models/Enrollment');

const DUMMY_STUDENT_ID = 'dummyStudent123';

// @desc    Get all enrollments for dummy student
// @route   GET /api/enrollments/me
exports.getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ studentId: DUMMY_STUDENT_ID }).populate('courseId');
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrollments', error });
  }
};

// @desc    Enroll dummy student into a course
// @route   POST /api/enrollments
exports.createEnrollment = async (req, res) => {
  const { courseId } = req.body;
  try {
    const exists = await Enrollment.findOne({ studentId: DUMMY_STUDENT_ID, courseId });
    if (exists) {
      return res.status(400).json({ message: 'Already enrolled' });
    }

    const enrollment = await Enrollment.create({
      studentId: DUMMY_STUDENT_ID,
      courseId,
    });

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: 'Error enrolling student', error });
  }
};
