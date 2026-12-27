const express = require('express');
const {createContact, getContacts, deleteContact} = require('../controllers/contact.controller')
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();
router.post('/', createContact);
router.get('/', authMiddleware, getContacts);
router.delete('/:id', authMiddleware,  deleteContact);


module.exports = router; 