import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding started...');

  // 1. Verileri Temizle
  await prisma.sale.deleteMany();
  await prisma.book.deleteMany();
  await prisma.user.deleteMany();

  // 2. Kullanıcıları Oluştur
  await prisma.user.create({
    data: {
      email: 'admin@test.com',
      password: '123456',
      role: 'ADMIN',
    },
  });

  await prisma.user.create({
    data: {
      email: 'user@test.com',
      password: '123456',
      role: 'CUSTOMER',
    },
  });

  // 3. Kitapları Oluştur
  const booksData = [
    {
      title: 'Saatleri Ayarlama Enstitüsü',
      author: 'Ahmet Hamdi Tanpınar',
      price: 120.50,
      image: 'https://picsum.photos/seed/book1/200/300',
    },
    {
      title: 'Tutunamayanlar',
      author: 'Oğuz Atay',
      price: 150.00,
      image: 'https://picsum.photos/seed/book2/200/300',
    },
    {
      title: 'Kürk Mantolu Madonna',
      author: 'Sabahattin Ali',
      price: 85.00,
      image: 'https://picsum.photos/seed/book3/200/300',
    },
    {
      title: 'İnce Memed',
      author: 'Yaşar Kemal',
      price: 135.00,
      image: 'https://picsum.photos/seed/book4/200/300',
    },
    {
      title: 'Aylak Adam',
      author: 'Yusuf Atılgan',
      price: 95.00,
      image: 'https://picsum.photos/seed/book5/200/300',
    },
  ];

  const createdBooks = [];
  for (const book of booksData) {
    const createdBook = await prisma.book.create({
      data: book,
    });
    createdBooks.push(createdBook);
  }

  // 4. Rastgele Satış Kayıtları (Son 3 ay içinde)
  const now = new Date();
  const salesCount = 20; // 15-20 arası istendi, 20 yapalım

  for (let i = 0; i < salesCount; i++) {
    // Rastgele bir kitap seç
    const randomBook = createdBooks[Math.floor(Math.random() * createdBooks.length)];
    
    // Son 90 gün içinde rastgele bir gün seç
    const randomDaysAgo = Math.floor(Math.random() * 90);
    const saleDate = new Date(now.getTime() - randomDaysAgo * 24 * 60 * 60 * 1000);

    await prisma.sale.create({
      data: {
        bookId: randomBook!.id,
        amount: randomBook!.price, 
        createdAt: saleDate,
      },
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });