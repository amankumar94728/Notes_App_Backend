const express = require('express');
const { createNote, getNotes,updateNote,deleteNote } = require('../controller/notesController.js');
const router = express.Router();
const { protect } = require('../middleware/authmiddleware.js');

// Protect all routes
router.use(protect);

router.post('/notes', createNote);
router.get('/notes', getNotes);
router.put('/notes/:id', updateNote);
router.delete('/notes/:id', deleteNote);

module.exports = router;

 