import { Request, Response } from 'express';
import { dbService } from '../services/db.service';

/**
 * POST /api/admin/reset
 * Veritabanını sıfırlayıp seed verilerini yükler.
 */
export const resetDatabase = async (req: Request, res: Response) => {
  try {
    const result = await dbService.resetToGoldenState();
    res.status(200).json(result);
  } catch (error) {
    console.error('Reset hatası:', error);
    res.status(500).json({ error: 'Veritabanı sıfırlanırken bir hata oluştu.' });
  }
};

/**
 * POST /api/admin/corrupt
 * Test amaçlı saçma/bozuk kitap verisi ekler.
 */
export const corruptDatabase = async (req: Request, res: Response) => {
  try {
    const result = await dbService.corruptDatabase();
    res.status(200).json(result);
  } catch (error) {
    console.error('Corrupt hatası:', error);
    res.status(500).json({ error: 'Bozuk veri eklenirken bir hata oluştu.' });
  }
};

/**
 * POST /api/admin/clean
 * Fiyatı ≤ 1 TL olan saçma verileri siler.
 */
export const cleanCorruptData = async (req: Request, res: Response) => {
  try {
    const result = await dbService.cleanCorruptData();
    res.status(200).json(result);
  } catch (error) {
    console.error('Clean hatası:', error);
    res.status(500).json({ error: 'Bozuk veriler silinirken bir hata oluştu.' });
  }
};

/**
 * POST /api/admin/books
 * Yeni kitap ekler.
 */
export const addBook = async (req: Request, res: Response) => {
  try {
    const { title, author, price, image } = req.body;
    const newBook = await dbService.addBook({ title, author, price: Number(price), image });
    res.status(201).json(newBook);
  } catch (error) {
    console.error('Kitap ekleme hatası:', error);
    res.status(500).json({ error: 'Kitap eklenirken bir hata oluştu.' });
  }
};

/**
 * DELETE /api/admin/books/:id
 * Kitabı ID'ye göre siler.
 */
export const deleteBook = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await dbService.deleteBook(id);
    res.status(200).json({ message: 'Kitap başarıyla silindi.' });
  } catch (error) {
    console.error('Kitap silme hatası:', error);
    res.status(500).json({ error: 'Kitap silinirken bir hata oluştu.' });
  }
};

/**
 * PATCH /api/admin/books/:id
 * Yalnızca kitabın fiyatını günceller.
 */
export const updateBookPrice = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { price } = req.body;
    const updatedBook = await dbService.updateBookPrice(id, Number(price));
    res.status(200).json(updatedBook);
  } catch (error) {
    console.error('Kitap fiyatı güncelleme hatası:', error);
    res.status(500).json({ error: 'Kitap fiyatı güncellenirken bir hata oluştu.' });
  }
};

/**
 * PUT /api/admin/books/:id
 * Kitabın tüm alanlarını günceller; filtreleme servise bırakılır.
 */
export const updateBook = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { title, author, price, image } = req.body;

    // Yalnızca gönderilen alanları objeye al; servis undefined değerleri handle eder
    const updateData: Record<string, unknown> = {};
    if (title !== undefined)  updateData.title  = title;
    if (author !== undefined) updateData.author = author;
    if (price !== undefined)  updateData.price  = Number(price);
    if (image !== undefined)  updateData.image  = image;

    const updatedBook = await dbService.updateBook(id, updateData);
    res.status(200).json(updatedBook);
  } catch (error) {
    console.error('Kitap güncelleme hatası:', error);
    res.status(500).json({ error: 'Kitap güncellenirken bir hata oluştu.' });
  }
};
