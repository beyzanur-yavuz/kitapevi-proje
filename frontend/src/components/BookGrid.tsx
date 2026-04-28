import { BookOpen, Plus, Loader2 } from 'lucide-react';
import type { Book } from '../types/book';

interface BookGridProps {
  books: Book[];
  loading: boolean;
  onAddToCart: (book: Book) => void;
}

/**
 * BookGrid
 * Shop sayfasındaki kitap kartlarını grid düzeninde listeler.
 * Yükleme durumu ve boş durum da burada yönetilir.
 */
export default function BookGrid({ books, loading, onAddToCart }: BookGridProps) {
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-60 gap-3">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        <p className="text-sm text-slate-600 font-medium">Kitaplar yükleniyor...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-60 text-slate-600">
        <BookOpen size={48} className="mb-4 opacity-30" />
        <p className="text-sm font-medium">Kitap bulunamadı</p>
      </div>
    );
  }

  return (
    <div
      className="grid gap-4 animate-fade-in"
      style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}
    >
      {books.map((book, index) => (
        <BookCard
          key={book.id}
          book={book}
          animationDelay={index * 30}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Yardımcı — tek bir kitap kartı
// ---------------------------------------------------------------------------
interface BookCardProps {
  book: Book;
  animationDelay: number;
  onAddToCart: (book: Book) => void;
}

function BookCard({ book, animationDelay, onAddToCart }: BookCardProps) {
  return (
    <div
      className="group rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/20 transition-all duration-300 overflow-hidden hover:bg-white/[0.04] hover:shadow-xl hover:shadow-indigo-500/5"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Kitap Kapağı */}
      <div className="aspect-[3/4] bg-[#0d1117] relative overflow-hidden">
        {book.image ? (
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-slate-800" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Bilgi */}
      <div className="p-2.5">
        <h3 className="text-[12px] font-semibold text-white truncate mb-0.5 group-hover:text-indigo-300 transition-colors duration-200">
          {book.title}
        </h3>
        <p className="text-[10px] text-slate-600 truncate mb-2">{book.author}</p>

        <div className="flex items-center justify-between">
          <span className="text-[12px] font-bold text-indigo-400" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            ₺{Number(book.price).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
          </span>
          <button
            onClick={() => onAddToCart(book)}
            className="flex items-center gap-1 px-2 py-1 bg-indigo-600/80 hover:bg-indigo-500 text-white text-[9px] font-semibold rounded-md transition-all duration-200 active:scale-95 shadow-sm shadow-indigo-600/10"
          >
            <Plus size={10} />
            Ekle
          </button>
        </div>
      </div>
    </div>
  );
}
