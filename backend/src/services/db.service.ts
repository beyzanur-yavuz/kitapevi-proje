import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

// ---------------------------------------------------------------------------
// Seed sabiti — resetToGoldenState'ten ayrıldı (SRP)
// ---------------------------------------------------------------------------
const SEED_BOOKS = [
  {
    title: 'Saatleri Ayarlama Enstitüsü',
    author: 'Ahmet Hamdi Tanpınar',
    price: 120.50,
    image: 'https://i.dr.com.tr/cache/600x600-0/originals/0000000027135-1.jpg',
  },
  {
    title: 'Tutunamayanlar',
    author: 'Oğuz Atay',
    price: 150.00,
    image: 'https://img.kitapyurdu.com/v1/getImage/fn:11462655/wi:500/wh:224bff9db',
  },
  {
    title: 'Kürk Mantolu Madonna',
    author: 'Sabahattin Ali',
    price: 85.00,
    image: 'https://i.dr.com.tr/cache/600x600-0/originals/0000000058245-1.jpg',
  },
  {
    title: 'İnce Memed',
    author: 'Yaşar Kemal',
    price: 135.00,
    image: 'https://www.yapikrediyayinlari.com.tr/dosyalar/2017/03/ince-memed-1-kap..jpg',
  },
  {
    title: 'Aylak Adam',
    author: 'Yusuf Atılgan',
    price: 95.00,
    image: 'https://i.dr.com.tr/cache/600x600-0/originals/0001850045001-1.jpg',
  },
];

// Test amaçlı saçma veri sabitleri
const CORRUPT_TITLES = [
  'Görünmez Mürekkepli Kitap',
  'Ters Yazılmış Roman',
  'Sadece Boş Sayfalar',
  'Sesli Koklanan Kitap',
  'Kendini Okuyan E-Kitap',
  'Su Altında Okunan Dergi',
  'Rüyada Yazılan Ansiklopedi',
  'Yerçekimsiz Okuma Kılavuzu',
  'Zamanda Yolculuk Rehberi (2. Baskı)',
  'Telepatik İletişim 101',
];

const CORRUPT_AUTHORS = [
  'Hayalet Yazar',
  'Robot Şair 3000',
  'Uzaylı Edebiyatçı',
  'Yapay Zeka Romancı',
  'Zamandan Gelen Yazar',
  'Paralel Evren Kaşifi',
  'Anonim Deha',
  'Dijital Ozan',
  'Kuantum Hikayeci',
  'Galaktik Besteci',
];

const CORRUPT_IMAGES = [
  'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516214104703-d870798883c5?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1454117096348-e4abbeae002c?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=300&h=450&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=300&h=450&auto=format&fit=crop',
];

// ---------------------------------------------------------------------------
// Tip tanımları
// ---------------------------------------------------------------------------
export interface BookInput {
  title: string;
  author: string;
  price: number;
  image: string;
}

export interface BookUpdateInput {
  title?: string;
  author?: string;
  price?: number;
  image?: string;
}

export interface PurchaseItem {
  bookId: number;
  quantity: number;
  price: number;
}

// ---------------------------------------------------------------------------
// DbService — her metod yalnızca tek bir veritabanı işleminden sorumludur
// ---------------------------------------------------------------------------
export class DbService {

  // -------------------------------------------------------------------------
  // Kullanıcı (Auth) işlemleri
  // -------------------------------------------------------------------------

  /** E-posta ile kullanıcı arar; auth.controller bağımlılığını keser */
  async findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  /** Yeni müşteri kullanıcı oluşturur (şifre zaten hash'li gelmeli) */
  async createUser(email: string, hashedPassword: string) {
    return prisma.user.create({
      data: { email, password: hashedPassword, role: 'CUSTOMER' },
    });
  }

  // -------------------------------------------------------------------------
  // Kitap okuma işlemleri
  // -------------------------------------------------------------------------

  /** Tüm kitapları getirir */
  async getBooks() {
    return prisma.book.findMany();
  }

  // -------------------------------------------------------------------------
  // İstatistik
  // -------------------------------------------------------------------------

  /** Satış istatistiklerini (toplam geliri) hesaplar ve döner */
  async getSalesStats() {
    const stats = await prisma.sale.aggregate({ _sum: { amount: true } });
    return { totalRevenue: stats._sum.amount ?? 0 };
  }

  // -------------------------------------------------------------------------
  // Kitap yazma işlemleri
  // -------------------------------------------------------------------------

  /** Yeni bir kitap ekler */
  async addBook(data: BookInput) {
    return prisma.book.create({ data });
  }

  /** ID'ye göre kitabı siler */
  async deleteBook(id: number) {
    return prisma.book.delete({ where: { id } });
  }

  /** ID'ye göre kitabın fiyatını günceller */
  async updateBookPrice(id: number, price: number) {
    return prisma.book.update({ where: { id }, data: { price } });
  }

  /** ID'ye göre kitabın tüm alanlarını günceller (yalnızca gönderilen alanlar) */
  async updateBook(id: number, data: BookUpdateInput) {
    return prisma.book.update({ where: { id }, data });
  }

  // -------------------------------------------------------------------------
  // Satış işlemleri
  // -------------------------------------------------------------------------

  /**
   * Kitap satın alma — tek sorguda toplu satış kaydı oluşturur.
   * Önceki N+1 döngüsü createMany ile değiştirildi.
   */
  async purchaseBooks(items: PurchaseItem[]) {
    const now = new Date();

    // Her adet için ayrı satır üret, ardından tek sorguda kaydet
    const salesData = items.flatMap((item) =>
      Array.from({ length: item.quantity }, () => ({
        bookId: item.bookId,
        amount: item.price,
        createdAt: now,
      }))
    );

    await prisma.sale.createMany({ data: salesData });

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const salesCount = salesData.length;

    return {
      message: `${salesCount} adet kitap başarıyla satın alındı.`,
      totalAmount,
      salesCount,
    };
  }

  // -------------------------------------------------------------------------
  // Admin / Yönetim işlemleri
  // -------------------------------------------------------------------------

  /**
   * Veritabanını sıfırlayıp seed verilerini yükler (Golden State).
   * NOT: Bu işlem mevcut kullanıcıları ve satışları SİLER.
   */
  async resetToGoldenState() {
    await prisma.sale.deleteMany();
    await prisma.book.deleteMany();
    await prisma.user.deleteMany();

    const hashedPassword = await bcrypt.hash('123456', 10);
    await prisma.user.createMany({
      data: [
        { email: 'admin@test.com', password: hashedPassword, role: 'ADMIN' },
        { email: 'user@test.com', password: hashedPassword, role: 'CUSTOMER' },
      ],
    });

    await prisma.book.createMany({ data: SEED_BOOKS });

    return { message: 'Veritabanı başarıyla sıfırlandı. Toplam gelir ₺0 olarak ayarlandı.' };
  }

  /**
   * Veritabanına hatalı/sahte data ekler (saçma kitaplar, fiyat < 1 TL).
   */
  async corruptDatabase() {
    const junkBooks = Array.from({ length: 10 }, (_, i) => ({
      title: CORRUPT_TITLES[i],
      author: CORRUPT_AUTHORS[i],
      price: parseFloat((Math.random() * 0.99 + 0.01).toFixed(2)),
      image: CORRUPT_IMAGES[i],
    }));

    await prisma.book.createMany({ data: junkBooks });

    return { message: '10 adet saçma/bozuk kitap verisi başarıyla eklendi.' };
  }

  /**
   * Fiyatı ≤ 1 TL olan kitapları (saçma verileri) ve ilgili satışları siler.
   */
  async cleanCorruptData() {
    const corruptBooks = await prisma.book.findMany({ where: { price: { lte: 1 } } });

    if (corruptBooks.length === 0) {
      return { message: 'Silinecek saçma veri bulunamadı.', deletedCount: 0 };
    }

    const corruptIds = corruptBooks.map((b) => b.id);

    // Önce bağlı satış kayıtları, sonra kitaplar siliniyor (FK kısıtlaması)
    await prisma.sale.deleteMany({ where: { bookId: { in: corruptIds } } });
    const result = await prisma.book.deleteMany({ where: { id: { in: corruptIds } } });

    return {
      message: `${result.count} adet saçma veri başarıyla silindi.`,
      deletedCount: result.count,
    };
  }
}

export const dbService = new DbService();