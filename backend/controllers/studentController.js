const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

const generateToken = (id) => {
  return jwt.sign({ id, role: 'student' }, process.env.JWT_SECRET || 'fallbacksecret', { expiresIn: '30d' });
};

exports.registerStudent = async (req, res) => {
  try {
    const { name, email, password, rollNo, course, phone } = req.body;
    const exists = await Student.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Student already exists' });
    const student = await Student.create({ name, email, password, rollNo, course, phone });
    res.status(201).json({
      _id: student._id, name: student.name, email: student.email, rollNo: student.rollNo,
      course: student.course, token: generateToken(student._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email });
    if (student && (await student.matchPassword(password))) {
      res.json({
        _id: student._id, name: student.name, email: student.email, rollNo: student.rollNo,
        course: student.course, token: generateToken(student._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).select('-password');
    if (student) res.json(student);
    else res.status(404).json({ message: 'Student not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};