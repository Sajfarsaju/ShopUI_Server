import express from 'express'
import { addNote, deleteNote, getAllNotes, searchNote, updateNote } from '../controller/notesController.js'

const notesRouter = express.Router()

notesRouter.get('/', getAllNotes)
notesRouter.post('/addNote', addNote)
notesRouter.patch("/:noteId", updateNote)
notesRouter.delete("/deleteNote/:noteId", deleteNote)
notesRouter.get("/search", searchNote)

export default notesRouter