const express = require('express');
const router = express.Router();
const { getAdmissions, createAdmission, updateAdmission, deleteAdmission } = require('../controllers/admissionController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAdmissions);
router.post('/', createAdmission);
router.put('/:id', protect, updateAdmission);
router.delete('/:id', protect, deleteAdmission);

module.exports = router;