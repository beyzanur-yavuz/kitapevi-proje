import { Router } from 'express';
import { getBooks, getSalesStats, purchaseBooks } from '../controllers/book.controller';

const router = Router();

// GET /api/books
router.get('/', getBooks);

// GET /api/books/stats
router.get('/stats', getSalesStats);

// POST /api/books/purchase - Müşteri kitap satın alma
router.post('/purchase', purchaseBooks);

export default router;
