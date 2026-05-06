import { Router } from 'express';
import { createBunga, getAllBunga, getBungaById, updateBunga, deleteBunga } from '../controllers/bunga.controller.js';

const router = Router();

// CRUD
router.post('/', createBunga); // CREATE
router.get('/', getAllBunga); // READ ALL
router.get('/:id', getBungaById); // READ BY ID
router.put('/:id', updateBunga); // UPDATE
router.delete('/:id', deleteBunga); // DELETE

export default router;
