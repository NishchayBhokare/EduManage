const express = require('express');
const router = express.Router();

const {getGallery, createGallery, deleteGallery, updateGallery} = require('../controllers/gallery.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, createGallery);
router.get('/', getGallery);
router.delete('/:id', authMiddleware, deleteGallery);
router.put('/:id', authMiddleware, updateGallery);

module.exports = router;