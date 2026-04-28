import express from 'express';
import cors from 'cors';

// Rotaları içeri aktarıyoruz
import adminRoutes from './src/routes/admin.routes';
import bookRoutes from './src/routes/book.routes';
import authRoutes from './src/routes/auth.routes';

const app = express();

// Middleware'ler
app.use(cors());
app.use(express.json());

// Rotaları kullanıyoruz
app.use('/api/admin', adminRoutes);     // POST /api/admin/reset, POST /api/admin/corrupt
app.use('/api/books', bookRoutes);      // GET /api/books, GET /api/books/stats
app.use('/api', authRoutes);            // POST /api/login

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} portunda çalışıyor.`);
});

export default app;
