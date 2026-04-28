import { useEffect, useState } from 'react';
import { api } from '../services/api';
import {
  ShoppingBag,
  LogOut,
  Plus,
  Minus,
  ShoppingCart,
  Trash2,
  BookOpen,
  Search,
  CheckCircle2,
  Package,
  Loader2,
  PartyPopper,

} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  image?: string;
}

interface CartItem extends Book {
  quantity: number;
}

export default function Shop() {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [purchasing, setPurchasing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await api.getBooks();
      setBooks(data);
    } catch (err) {
      console.error("Kitaplar yüklenirken hata oluştu:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const addToCart = (book: Book) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === book.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...book, quantity: 1 }];
    });
  };

  const removeFromCart = (bookId: string) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === bookId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map(item =>
          item.id === bookId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prevCart.filter(item => item.id !== bookId);
    });
  };

  const deleteFromCart = (bookId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== bookId));
  };

  const handlePurchase = async () => {
    if (cart.length === 0) return;
    try {
      setPurchasing(true);
      const items = cart.map(item => ({
        bookId: Number(item.id),
        quantity: item.quantity,
        price: item.price,
      }));
      await api.purchaseBooks(items);
      setPurchaseSuccess(true);
      setCart([]);
      setTimeout(() => setPurchaseSuccess(false), 3000);
    } catch (err) {
      console.error("Satın alma hatası:", err);
      alert('Satın alma işlemi başarısız oldu.');
    } finally {
      setPurchasing(false);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((a, b) => a + b.quantity, 0);

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-[#06080f] text-slate-300 overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* SOL - KİTAP LİSTESİ */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <header className="h-16 bg-[#0a0e18]/60 backdrop-blur-xl border-b border-white/[0.06] px-8 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-[15px] font-bold text-white tracking-tight leading-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Kitapevi
              </h1>
              <p className="text-[11px] text-slate-600 font-medium mt-0.5">Mağaza</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-indigo-400 transition-colors duration-300" />
              <input
                type="text"
                placeholder="Kitap veya yazar ara..."
                className="bg-white/[0.03] border border-white/[0.06] rounded-xl py-2 pl-10 pr-4 text-sm text-white outline-none w-72 transition-all duration-300 placeholder:text-slate-700 hover:border-white/[0.1] focus:!border-indigo-500/50 focus:bg-white/[0.05]"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3.5 py-2 text-slate-500 hover:text-red-400 hover:bg-red-500/8 text-[12px] font-medium rounded-xl transition-all duration-200 border border-transparent hover:border-red-500/15"
            >
              <LogOut size={15} /> Çıkış
            </button>
          </div>
        </header>

        {/* KİTAP GRID */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="flex justify-center items-center h-60">
                <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="grid gap-4 animate-fade-in" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
                {filteredBooks.map((book, index) => (
                  <div
                    key={book.id}
                    className="group rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/20 transition-all duration-300 overflow-hidden hover:bg-white/[0.04] hover:shadow-xl hover:shadow-indigo-500/5"
                    style={{ animationDelay: `${index * 30}ms` }}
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
                          onClick={() => addToCart(book)}
                          className="flex items-center gap-1 px-2 py-1 bg-indigo-600/80 hover:bg-indigo-500 text-white text-[9px] font-semibold rounded-md transition-all duration-200 active:scale-95 shadow-sm shadow-indigo-600/10"
                        >
                          <Plus size={10} />
                          Ekle
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* SAĞ - SEPET */}
      <aside className="w-[300px] bg-[#0a0e18] flex flex-col flex-shrink-0 border-l border-white/[0.06]">
        {/* Sepet Başlık */}
        <div className="h-16 px-6 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="w-5 h-5 text-indigo-400" />
            <h2 className="text-[15px] font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Sepet</h2>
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
            <div className="h-full flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] flex items-center justify-center mb-4 border border-white/[0.06]">
                <Package size={28} className="text-slate-700" />
              </div>
              <p className="text-sm font-medium text-slate-700 mb-1">Sepetiniz boş</p>
              <p className="text-[11px] text-slate-800">Mağazadan kitap ekleyin</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3.5 flex items-center gap-3.5 transition-all duration-200 hover:bg-white/[0.04] animate-fade-in"
              >
                {/* Thumbnail */}
                {/* 263. satırdan başlayarak değiştirin */}
                <div className="w-[54px] h-[54px] min-w-[40px] rounded-lg bg-[#131a27] flex-shrink-0 overflow-hidden border border-white/[0.06]">
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  ) : (



                    <div className="w-full h-full flex items-center justify-center">
                      <BookOpen className="w-4 h-4 text-slate-700" />
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-[12px] font-semibold text-white truncate">{item.title}</h4>
                  <p className="text-[12px] text-indigo-400 font-semibold mt-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    ₺{item.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                {/* Miktar */}
                <div className="flex items-center gap-1.5 bg-white/[0.03] rounded-lg p-1 border border-white/[0.06]">
                  <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/[0.08] rounded transition-all">
                    <Minus size={12} />
                  </button>
                  <span className="text-xs font-bold text-white w-5 text-center">{item.quantity}</span>
                  <button onClick={() => addToCart(item)} className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/[0.08] rounded transition-all">
                    <Plus size={12} />
                  </button>
                </div>

                <button onClick={() => deleteFromCart(item.id)} className="p-1.5 text-slate-700 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Toplam & Satın Al */}
        <div className="p-6 border-t border-white/[0.06] bg-white/[0.01]">
          <div className="space-y-2.5 mb-6">
            <div className="flex justify-between items-center text-slate-500 text-xs font-medium">
              <span>Ara Toplam</span>
              <span>₺{cartTotal.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between items-center text-slate-500 text-xs font-medium">
              <span>KDV (%10)</span>
              <span>₺{(cartTotal * 0.1).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="h-px bg-white/[0.06] my-1" />
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-slate-600 font-semibold uppercase tracking-wider">Toplam</span>
              <span className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                ₺{(cartTotal * 1.1).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
          <button
            onClick={handlePurchase}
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
    </div>
  );
}