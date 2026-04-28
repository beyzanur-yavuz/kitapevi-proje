import { BookOpen, Edit2, Trash2, Zap } from 'lucide-react';
import type { Book } from '../types/book';

interface BookTableRowProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
  animationDelay?: number;
}

/**
 * BookTableRow
 * Dashboard kitap tablosundaki tek bir satırı render eder.
 * "Saçma veri" (fiyat ≤ 1 TL) tespiti ve görsel vurgusu burada izole.
 */
export default function BookTableRow({ book, onEdit, onDelete, animationDelay = 0 }: BookTableRowProps) {
  const isCorrupt = book.price <= 1;

  return (
    <div
      className={`grid grid-cols-[56px_1fr_1fr_100px_80px] gap-4 items-center px-5 py-3 rounded-xl transition-all duration-200 group ${
        isCorrupt
          ? 'bg-purple-500/[0.04] hover:bg-purple-500/[0.08] border border-purple-500/10'
          : 'bg-white/[0.02] hover:bg-white/[0.04] border border-transparent hover:border-white/[0.06]'
      }`}
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Kapak küçük resim */}
      <div className="w-10 h-10 rounded-lg bg-[#131a27] flex items-center justify-center overflow-hidden border border-white/[0.06] group-hover:border-indigo-500/20 transition-colors">
        {book.image ? (
          <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
        ) : (
          <BookOpen className="w-4 h-4 text-slate-700" />
        )}
      </div>

      {/* Başlık + saçma veri etiketi */}
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm font-medium text-white truncate">{book.title}</span>
        {isCorrupt && (
          <span className="text-[9px] font-bold text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded border border-purple-500/15 flex-shrink-0 flex items-center gap-1">
            <Zap size={8} />
            SAÇMA
          </span>
        )}
      </div>

      {/* Yazar */}
      <span className="text-sm text-slate-500 truncate">{book.author}</span>

      {/* Fiyat */}
      <span className={`text-sm font-semibold text-right tabular-nums ${isCorrupt ? 'text-purple-400' : 'text-indigo-400'}`}>
        ₺{Number(book.price).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
      </span>

      {/* İşlem butonları */}
      <div className="flex justify-end gap-0.5 pr-1">
        <button
          onClick={() => onEdit(book)}
          className="p-2 text-slate-600 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all duration-200"
          title="Düzenle"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onDelete(book.id)}
          className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200"
          title="Sil"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
