# Kitabevi Demo Platformu: "İlk Günkü Satışa Hazır" E-Ticaret Sistemi 📚

Bu proje, bir kitabevi e-ticaret uygulamasında veya yazılım demolarında **bozulan verileri milisaniyeler içinde temizleyerek sistemi tekrar pazarlama demosuna hazır hale getiren** bir "Golden State" mekanizması sunar.

Node.js | Express | Prisma | React | Vite | Tailwind CSS

## 🎯 The Problem & The Solution (Ödevin Amacı / Neden Yapıldı?)

🔴 **Problem: Kirlenen Demo Verileri**
Yazılım veya ürün demolarında, e-ticaret siteleri sıkça test amaçlı kullanılır. Müşteriye ürünü gösterirken sisteme "deneme", "test ürünü", "asdasd" gibi anlamsız veriler eklenir veya mevcut gerçek veriler düzenlenir/silinir. Bir sonraki sunumda sistem dağınık ve kullanılamaz halde bulunur. Her sunum öncesi sistemi manuel temizlemek hem çok büyük bir efor kaybıdır hem de hata riskini artırır.

🟢 **Çözüm: "Sihirli" Sıfırlama Mekanizması**
Projede mevcut e-ticaret özellikleri (kitap listeleme, sepet vb.) ile birlikte bir **yönetici reset düğmesi (veya gizli kısayol)** bulunur. Sistemi sınamak adına dilenen kadar saçma sapan işlem yapılabilir, ürünler eklenebilir veya silinebilir. Satış veya demo sonrasında bu butona basıldığında, tüm sistem "Altın Şablon"a (Golden State), yani o platformun sunulması istenen en kusursuz ve temiz haline saniyeler içinde geri döner.

## ⚙️ Under the Hood (Nasıl Çalışıyor?)

Sıfırlama işlemi arka planda veritabanı motoru ile hızlıca gerçekleşir. `backend/scripts/reset-db.js` betikleri ve **Prisma ORM** aracılığı ile kirlenmiş ve sonradan eklenmiş tüm tablolar silinir veya sıfırlanır, yerine `demo_blueprint` olarak adlandırabileceğimiz Seed verileri (orijinal kitabevi verileri) tekrar doldurulur.

| Aşama                      | Teknik Detay                                                                                                                                                                                             |
| :------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tamamen Güvenli Auth**   | Parolalar veritabanına kaydedilirken `bcrypt` ile şifrelenir (hash). Sistemde yetkisiz bir "Sıfırlama" işlemine karşı sadece `role: ADMIN` olan kullanıcılar yetkili kılınır.                            |
| **Atomik ve Hızlı Reset**  | Veritabanını temizlemek ve yerine hazır şablonu koymak için Node.js ve Prisma kullanılmıştır. İzolasyon ile "demo_active" veriler çöpe atılsa da kod tabanındaki "altın veri şablonu" her zaman korunur. |
| **Dinamik State Yönetimi** | Frontend tarafında sepet güncellemeleri, özel hook'lar (Custom Hooks: `useCart`) ile component hiyerarşisinde taşınır ve gereksiz render işlemlerinin önüne geçilir.                                     |
| **Admin Panel ve Analiz**  | Recharts kütüphanesi ile kullanıcı satış istatistikleri görselleştirilmiştir. Yönetici Paneli aynı zamanda sistemin kontrol ve reset noktasıdır.                                                         |

## 🏗️ Architecture & Stack

Proje, hem geliştirici deneyimini hem de son kullanıcı hızını maksimuma çıkarmak için popüler ve güncel araçlarla tasarlanmıştır.

🗂️ **Katman Özeti**

- **Frontend:** React, Vite (hızlı build), Tailwind CSS (styling), Lucide React (ikonlar), Axios.
- **Backend:** Node.js, Express.js (RESTful API), TypeScript.
- **Veritabanı:** Prisma ORM ile yönetilen SQLite (Geliştirme, ödev demosu ve hızlı taşıma için idealdir).

## 🚀 Kurulum (Ödev Demo Ortamı)

Projeyi 29.04 tarihindeki uygulama dersinde (kendi cihazınızda demo için) çalıştırmak üzere aşağıdaki adımları izleyin.

### Ön Koşullar

- Node.js (v18+ önerilir)
- NPM

### Adım 1: Backend'i Çalıştırın

Yeni bir terminalde backend dizinine gidin ve gerekli kurulumları yapın.

```bash
# Proje kökünden backend klasörüne geçin
cd backend

# Bağımlılıkları yükleyin
npm install

# .env dosyanızı oluşturun (MacOS/Linux için)
echo "DATABASE_URL=\"file:./dev.db\"" > .env
echo "JWT_SECRET=\"cok_gizli_ozel_anahtar_123\"" >> .env
echo "PORT=3000" >> .env
```

**(Önemli Not:** Windows PowerShell kullanıyorsanız `.env` dosyasını manuel oluşturup içinize üstteki satırları yazmanız önerilir.)

```bash
# Veritabanını oluşturun ve sistemin ilk "Altın (Golden State)" verilerini yükleyin
npx prisma migrate dev --name init
npm run seed

# API servisini başlatın
npm run dev
```

Backend varsayılan olarak `http://localhost:3000` portunda çalışacaktır.

### Adım 2: Frontend'i Çalıştırın

Yeni bir terminal penceresi açın:

```bash
# Proje kökünden frontend klasörüne geçin
cd frontend

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

Frontend varsayılan olarak `http://localhost:5173` portunda çalışıp tarayıcıda uygulamanızı gösterecektir.


