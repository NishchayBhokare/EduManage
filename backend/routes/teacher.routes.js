const express = require('express');
const router = express.Router();

const {createTeacher,getTeachers,updateTeacher,deleteTeacher} = require('../controllers/teacher.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/',authMiddleware, createTeacher);
router.get('/', getTeachers);
router.delete('/:id',   authMiddleware, deleteTeacher);
router.put('/:id',authMiddleware, updateTeacher);

module.exports = router;
