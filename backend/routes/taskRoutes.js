import express from 'express';
import {protect} from '../middleware/authMiddleware.js';
import { createTask, deleteTask, updateTask } from '../controllers/taskController.js';
import { getTasksByProjet } from '../controllers/taskController.js';

const router = express.Router();

router.post('/', protect, createTask);

router.get('/projet/:projetId', protect, getTasksByProjet);

router.put('/:id', protect, updateTask);

router.delete('/:id', protect, deleteTask);

export default router;