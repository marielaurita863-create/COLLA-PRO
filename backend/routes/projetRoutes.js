import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createProjet, getProjets } from '../controllers/ProjetController.js';


const router = express.Router();

router.post('/', protect, createProjet);

// route Get/API/projets pour recuperer les projets
router.get('/', protect, getProjets);

export default router;