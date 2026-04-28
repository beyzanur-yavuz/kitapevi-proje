import { Router } from 'express';
import { resetDatabase, corruptDatabase, cleanCorruptData, addBook, deleteBook, updateBookPrice, updateBook } from '../controllers/admin.controller';

const router = Router();

// POST /api/admin/reset -> Veritabanını sıfırlayıp seed verilerini yükler
router.post('/reset', resetDatabase);

// POST /api/admin/corrupt -> Veritabanına test amaçlı saçma/bozuk veri ekler
router.post('/corrupt', corruptDatabase);

// POST /api/admin/clean -> Saçma/bozuk verileri siler
router.post('/clean', cleanCorruptData);

// POST /api/admin/books -> Yeni kitap ekler
router.post('/books', addBook);

// PUT /api/admin/books/:id -> ID ile kitabın tüm bilgilerini günceller
router.put('/books/:id', updateBook);

// DELETE /api/admin/books/:id -> ID ile kitabı siler
router.delete('/books/:id', deleteBook);

// PATCH /api/admin/books/:id -> ID ile kitabın fiyatını günceller
router.patch('/books/:id', updateBookPrice);

export default router;
