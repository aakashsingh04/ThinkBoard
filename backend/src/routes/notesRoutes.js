import express from 'express';
import { createNote, deleteNote, getAllNotes, getNoteByID, updateNote } from '../controllers/notesControllers.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protectRoute);

router.get("/", getAllNotes);
router.get("/:id", getNoteByID);
router.post("/", createNote);
router.put("/:id",updateNote);
router.delete("/:id", deleteNote);

export default router;