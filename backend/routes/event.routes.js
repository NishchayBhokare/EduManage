const express = require('express');
const router = express.Router();

const {createEvent, getEvents, deleteEvent, updateEvent} = require('../controllers/event.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, createEvent);
router.get('/', getEvents);
router.delete('/:id', authMiddleware, deleteEvent);
router.put('/:id', authMiddleware, updateEvent);


module.exports = router;