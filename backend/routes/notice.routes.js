const express = require('express');
const router = express.Router();

const {createNotice, getNotice, deleteNotice, updateNotice} = require('../controllers/notice.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/',authMiddleware, createNotice);
router.get('/', getNotice);
router.delete('/:id', authMiddleware, deleteNotice);
router.put('/:id', authMiddleware, updateNotice);

module.exports = router;