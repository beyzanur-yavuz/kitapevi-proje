import { Request, Response } from 'express';
import { dbService } from '../services/db.service';

export const getBooks = async (req: Request, res: Response) => {
  try {
    const books = await dbService.getBooks();
    res.status(200).json(books);
  } catch (error) {
    console.error('Error in getBooks:', error);
    res.status(500).json({ error: 'Kitaplar getirilirken bir hata oluştu.' });
  }
};

export const getSalesStats = async (req: Request, res: Response) => {
  try {
    const stats = await dbService.getSalesStats();
    res.status(200).json(stats);
  } catch (error) {
    console.error('Error in getSalesStats:', error);
    res.status(500).json({ error: 'Satış istatistikleri getirilirken bir hata oluştu.' });
  }
};

export const purchaseBooks = async (req: Request, res: Response) => {
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Geçerli bir sipariş listesi gönderiniz.' });
    }
    const result = await dbService.purchaseBooks(items);
    res.status(201).json(result);
  } catch (error) {
    console.error('Error in purchaseBooks:', error);
    res.status(500).json({ error: 'Satın alma işlemi sırasında bir hata oluştu.' });
  }
};
