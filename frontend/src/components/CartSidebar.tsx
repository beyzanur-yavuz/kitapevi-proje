import {
  ShoppingCart,
  BookOpen,
  Package,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  Loader2,
  PartyPopper,
} from 'lucide-react';
import type { CartItem, Book } from '../types/book';

interface CartSidebarProps {
  cart: CartItem[];
  cartTotal: number;
  cartItemCount: number;
  purchasing: boolean;
  purchaseSuccess: boolean;
  onAddToCart: (book: Book) => void;
  onRemoveFromCart: (id: string) => void;
  onDeleteFromCart: (id: string) => void;
  onPurchase: () => void;
}

/**
 * CartSidebar
 * Shop sayfasındaki sağ panel — sepet listesi, özet ve satın al butonu.
 * Tüm sepet UI'ı Shop.tsx'ten buraya taşındı.
 */
export default function CartSidebar({
  cart,
  cartTotal,
  cartItemCount,
  purchasing,
  purchaseSuccess,
  onAddToCart,
  onRemoveFromCart,
  onDeleteFromCart,
  onPurchase,
}: CartSidebarProps) {
  const taxAmount = cartTotal * 0.1;
  const grandTotal = cartTotal * 1.1;

  return (
    <aside className="w-[300px] bg-[#0a0e18] flex flex-col flex-shrink-0 border-l border-white/[0.06]">

      {/* Başlık */}
      <div className="h-16 px-6 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <ShoppingCart className="w-5 h-5 text-indigo-400" />
          <h2 className="text-[15px] font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Sepet
          </h2>
        </div>
        {cartItemCount > 0 && (
          <span className="text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/15">
            {cartItemCount} ürün
          </span>
        )}
      </div>

      {/* Sepet İçerik */}
      <div className="flex-1 overflow-y-auto p-5 space-y-2.5">
        {/* Başarı Mesajı */}
        {purchaseSuccess && (
          <div className="bg-emerald-500/8 border border-emerald-500/15 rounded-xl p-4 flex items-center gap-3 animate-slide-up">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center flex-shrink-0">
              <PartyPopper className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-emerald-300">Sipariş Tamamlandı!</p>
              <p className="text-[11px] text-emerald-500/70 mt-0.5">Kitaplarınız hazırlanıyor</p>
            </div>
          </div>
        )}

        {cart.length === 0 && !purchaseSuccess ? (
          <EmptyCart />
        ) : (
          cart.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onAdd={() => onAddToCart(item)}
              onRemove={() => onRemoveFromCart(item.id)}
              onDelete={() => onDeleteFromCart(item.id)}
            />
          ))
        )}
      </div>

      {/* Özet & Satın Al */}
      <div className="p-6 border-t border-white/[0.06] bg-white/[0.01]">
        <div className="space-y-2.5 mb-6">
          <SummaryRow label="Ara Toplam" value={cartTotal} />
          <SummaryRow label="KDV (%10)" value={taxAmount} />
          <div className="h-px bg-white/[0.06] my-1" />
          <div className="flex justify-between items-center">
            <span className="text-[11px] text-slate-600 font-semibold uppercase tracking-wider">Toplam</span>
            <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              ₺{grandTotal.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <button
          onClick={onPurchase}
          disabled={cart.length === 0 || purchasing}
          className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-600 text-white text-[13px] font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-indigo-600/15 disabled:shadow-none flex items-center justify-center gap-2.5 active:scale-[0.98] disabled:cursor-not-allowed btn-glow"
        >
          {purchasing ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              İşleniyor...
            </>
          ) : (
            <>
              <CheckCircle2 size={16} />
              Siparişi Tamamla
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

// ---------------------------------------------------------------------------
// Yardımcı bileşenler
// ---------------------------------------------------------------------------

function EmptyCart() {
  return (
    <div className="h-full flex flex-col items-center justify-center">
      <div className="w-16 h-16 rounded-2xl bg-white/[0.03] flex items-center justify-center mb-4 border border-white/[0.06]">
        <Package size={28} className="text-slate-700" />
      </div>
      <p className="text-sm font-medium text-slate-700 mb-1">Sepetiniz boş</p>
      <p className="text-[11px] text-slate-800">Mağazadan kitap ekleyin</p>
    </div>
  );
}

interface CartItemRowProps {
  item: CartItem;
  onAdd: () => void;
  onRemove: () => void;
  onDelete: () => void;
}

function CartItemRow({ item, onAdd, onRemove, onDelete }: CartItemRowProps) {
  return (
    <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3.5 flex items-center gap-3.5 transition-all duration-200 hover:bg-white/[0.04] animate-fade-in">
      {/* Küçük resim */}
      <div className="w-[54px] h-[54px] min-w-[54px] rounded-lg bg-[#131a27] flex-shrink-0 overflow-hidden border border-white/[0.06]">
        {item.image ? (
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-slate-700" />
          </div>
        )}
      </div>

      {/* Bilgi */}
      <div className="flex-1 min-w-0">
        <h4 className="text-[12px] font-semibold text-white truncate">{item.title}</h4>
        <p className="text-[12px] text-indigo-400 font-semibold mt-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          ₺{item.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
        </p>
      </div>

      {/* Miktar kontrolleri */}
      <div className="flex items-center gap-1.5 bg-white/[0.03] rounded-lg p-1 border border-white/[0.06]">
        <button onClick={onRemove} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/[0.08] rounded transition-all">
          <Minus size={12} />
        </button>
        <span className="text-xs font-bold text-white w-5 text-center">{item.quantity}</span>
        <button onClick={onAdd} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/[0.08] rounded transition-all">
          <Plus size={12} />
        </button>
      </div>

      {/* Sil */}
      <button onClick={onDelete} className="p-1.5 text-slate-700 hover:text-red-400 transition-colors">
        <Trash2 size={14} />
      </button>
    </div>
  );
}

interface SummaryRowProps {
  label: string;
  value: number;
}

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex justify-between items-center text-slate-500 text-xs font-medium">
      <span>{label}</span>
      <span>₺{value.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</span>
    </div>
  );
}
