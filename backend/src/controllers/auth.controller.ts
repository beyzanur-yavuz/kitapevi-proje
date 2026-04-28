import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { dbService } from '../services/db.service';

/**
 * POST /api/register
 * Yeni müşteri hesabı oluşturur.
 */
export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const existingUser = await dbService.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Bu email zaten kullanılıyor' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await dbService.createUser(email, hashedPassword);

    res.status(201).json(newUser);
  } catch (error) {
    console.error('Kayıt hatası:', error);
    res.status(500).json({ error: 'Kullanıcı oluşturulurken bir hata oluştu' });
  }
};

/**
 * POST /api/login
 * E-posta ve şifre ile kimlik doğrular.
 */
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const user = await dbService.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Geçersiz email veya şifre' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Geçersiz email veya şifre' });
    }

    res.json(user);
  } catch (error) {
    console.error('Giriş hatası:', error);
    res.status(500).json({ error: 'Sunucu hatası' });
  }
};
