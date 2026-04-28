/** Veritabanından gelen kitap verisi */
export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  image?: string;
}

/** Sepetteki kitap — miktar bilgisiyle birlikte */
export interface CartItem extends Book {
  quantity: number;
}

/** Kitap ekleme / güncelleme formu alanları */
export interface BookFormData {
  title: string;
  author: string;
  price: string;
  image: string;
}
