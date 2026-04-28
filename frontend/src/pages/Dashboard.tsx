import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import {
  BookMarked,
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  X,
  RefreshCw,
  AlertTriangle,
  Sparkles,
  LogOut,
  DollarSign,
  TrendingUp,
  Package,
  Zap
} from 'lucide-react';

interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  image?: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    price: '',
    image: '',
  });

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await api.getBooks();
      setBooks(data);
    } catch (err) {
      console.error("Kitap çekme hatası:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const stats = await api.getSalesStats();
      setTotalRevenue(stats.totalRevenue);
    } catch (err) {
      console.error("İstatistik çekme hatası:", err);
    }
  };

  useEffect(() => {
    fetchBooks();
    fetchStats();
  }, []);

  const handleReset = async () => {
    if (!window.confirm('Veritabanını sıfırlamak istediğinize emin misiniz? Tüm veriler silinip baştan yüklenecek.')) return;
    try {
      setActionLoading('reset');
      await api.resetDB();
      await fetchBooks();
      await fetchStats();
      alert("Sistem sıfırlandı. Toplam gelir ₺0 olarak ayarlandı.");
    } catch (err) {
      console.error("Reset hatası:", err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleCorrupt = async () => {
    try {
      setActionLoading('corrupt');
      await api.corruptDB();
      await fetchBooks();
      alert("10 adet saçma kitap verisi eklendi!");
    } catch (err) {
      console.error("Corrupt hatası:", err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleCleanCorrupt = async () => {
    try {
      setActionLoading('clean');
      const result = await api.cleanCorruptDB();
      await fetchBooks();
      alert(result.message);
    } catch (err) {
      console.error("Clean hatası:", err);
    } finally {
      setActionLoading(null);
    }
  };

  const handleAddBook = async () => {
    if (!formData.title || !formData.author || !formData.price) {
      alert('Lütfen tüm alanları doldurunuz');
      return;
    }
    try {
      if (editingBook) {
        await api.updateBook(editingBook.id, {
          title: formData.title,
          author: formData.author,
          price: parseFloat(formData.price),
          image: formData.image,
        });
        alert('Kitap başarıyla güncellendi');
      } else {
        await api.addBook({
          title: formData.title,
          author: formData.author,
          price: parseFloat(formData.price),
          image: formData.image || `https://picsum.photos/seed/${Date.now()}/200/300`,
        });
        alert('Yeni kitap başarıyla eklendi');
      }
      closeModal();
      fetchBooks();
    } catch (err) {
      alert('İşlem başarısız oldu.');
    }
  };

  const handleDeleteBook = async (id: string) => {
    if (!window.confirm('Bu kitabı silmek istediğinize emin misiniz?')) return;
    try {
      await api.deleteBook(id);
      fetchBooks();
    } catch (err) {
      alert('Silme işlemi başarısız oldu');
    }
  };

  const handleEditBook = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      price: book.price.toString(),
      image: book.image || '',
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingBook(null);
    setFormData({ title: '', author: '', price: '', image: '' });
  };

  const handleLogout = () => {
    if (window.confirm('Çıkış yapmak istediğinize emin misiniz?')) {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  const corruptCount = books.filter(b => b.price <= 1).length;

  return (
    <div className="flex h-screen bg-[#06080f] text-slate-300 overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* SIDEBAR */}
      <aside className="w-[260px] bg-[#0a0e18] border-r border-white/[0.06] flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="p-5 flex items-center gap-3 border-b border-white/[0.06]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-[15px] text-white tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Kitapevi</span>
            <p className="text-[10px] text-slate-600 font-medium">Admin Panel</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/15 transition-all">
            <BookMarked className="w-[18px] h-[18px]" />
            <span className="text-[13px] font-semibold">Envanter Yönetimi</span>
          </button>
        </nav>

        {/* Toplam Gelir */}
        <div className="mx-3 mb-3 p-4 rounded-2xl bg-gradient-to-br from-emerald-500/8 to-teal-500/5 border border-emerald-500/12">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Toplam Gelir</span>
          </div>
          <div className="flex items-baseline gap-1">
            <DollarSign className="w-4 h-4 text-emerald-400 opacity-60" />
            <span className="text-xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              ₺{totalRevenue.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Saçma Veri Butonları */}
        <div className="p-3 border-t border-white/[0.06] space-y-1.5">
          <button
            onClick={handleCorrupt}
            disabled={actionLoading === 'corrupt'}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-[11px] font-semibold text-purple-400 hover:bg-purple-500/8 rounded-xl border border-purple-500/12 transition-all duration-200 disabled:opacity-40"
          >
            {actionLoading === 'corrupt' ? (
              <div className="w-3.5 h-3.5 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <AlertTriangle className="w-3.5 h-3.5" />
            )}
            Saçma Veri Ekle
          </button>
          <button
            onClick={handleCleanCorrupt}
            disabled={actionLoading === 'clean'}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-[11px] font-semibold text-cyan-400 hover:bg-cyan-500/8 rounded-xl border border-cyan-500/12 transition-all duration-200 disabled:opacity-40"
          >
            {actionLoading === 'clean' ? (
              <div className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            Saçma Veriyi Sil
          </button>
          <button
            onClick={handleReset}
            disabled={actionLoading === 'reset'}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-[11px] font-semibold text-amber-400 hover:bg-amber-500/8 rounded-xl border border-amber-500/12 transition-all duration-200 disabled:opacity-40"
          >
            {actionLoading === 'reset' ? (
              <div className="w-3.5 h-3.5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5" />
            )}
            Sistemi Sıfırla
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* HEADER */}
        <header className="h-16 bg-[#0a0e18]/60 backdrop-blur-xl border-b border-white/[0.06] px-8 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold text-white tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Kitap Yönetimi
            </h1>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600 font-medium bg-white/[0.03] px-3 py-1 rounded-lg border border-white/[0.06]">
                {books.length} kitap
              </span>
              {corruptCount > 0 && (
                <span className="text-xs text-purple-400 font-medium bg-purple-500/8 px-3 py-1 rounded-lg border border-purple-500/12 flex items-center gap-1.5">
                  <Zap size={12} />
                  {corruptCount} saçma veri
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-[13px] font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/15 active:scale-[0.97]"
            >
              <Plus className="w-4 h-4" />
              Yeni Kitap
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3.5 py-2 text-slate-500 hover:text-red-400 hover:bg-red-500/8 text-[12px] font-medium rounded-xl transition-all duration-200 border border-transparent hover:border-red-500/15"
            >
              <LogOut className="w-4 h-4" />
              Çıkış
            </button>
          </div>
        </header>

        {/* TABLE */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-6xl mx-auto">
            {loading ? (
              <div className="flex justify-center items-center h-60">
                <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : books.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-60 text-slate-600">
                <Package size={48} className="mb-4 opacity-30" />
                <p className="text-sm font-medium">Henüz kitap eklenmemiş</p>
              </div>
            ) : (
              <div className="animate-fade-in">
                {/* Table Header */}
                <div className="grid grid-cols-[56px_1fr_1fr_100px_80px] gap-4 px-5 py-3 text-[11px] font-semibold text-slate-600 uppercase tracking-wider border-b border-white/[0.06] mb-1">
                  <span></span>
                  <span>Kitap Adı</span>
                  <span>Yazar</span>
                  <span className="text-right">Fiyat</span>
                  <span className="text-right pr-2">İşlem</span>
                </div>

                {/* Table Body */}
                <div className="space-y-0.5">
                  {books.map((book, index) => {
                    const isCorrupt = book.price <= 1;
                    return (
                      <div
                        key={book.id}
                        className={`grid grid-cols-[56px_1fr_1fr_100px_80px] gap-4 items-center px-5 py-3 rounded-xl transition-all duration-200 group ${
                          isCorrupt
                            ? 'bg-purple-500/[0.04] hover:bg-purple-500/[0.08] border border-purple-500/10'
                            : 'bg-white/[0.02] hover:bg-white/[0.04] border border-transparent hover:border-white/[0.06]'
                        }`}
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        {/* Thumbnail */}
                        <div className="w-10 h-10 rounded-lg bg-[#131a27] flex items-center justify-center overflow-hidden border border-white/[0.06] group-hover:border-indigo-500/20 transition-colors">
                          {book.image ? (
                            <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                          ) : (
                            <BookOpen className="w-4 h-4 text-slate-700" />
                          )}
                        </div>

                        {/* Title */}
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-sm font-medium text-white truncate">{book.title}</span>
                          {isCorrupt && (
                            <span className="text-[9px] font-bold text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded border border-purple-500/15 flex-shrink-0">
                              SAÇMA
                            </span>
                          )}
                        </div>

                        {/* Author */}
                        <span className="text-sm text-slate-500 truncate">{book.author}</span>

                        {/* Price */}
                        <span className={`text-sm font-semibold text-right tabular-nums ${isCorrupt ? 'text-purple-400' : 'text-indigo-400'}`}>
                          ₺{Number(book.price).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
                        </span>

                        {/* Actions */}
                        <div className="flex justify-end gap-0.5 pr-1">
                          <button
                            onClick={() => handleEditBook(book)}
                            className="p-2 text-slate-600 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-all duration-200"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteBook(book.id)}
                            className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-[#131a27] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 max-w-md w-full overflow-hidden animate-slide-up">
            <div className="p-6 border-b border-white/[0.06] flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {editingBook ? 'Kitap Düzenle' : 'Yeni Kitap Ekle'}
                </h2>
                <p className="text-xs text-slate-600 mt-1">Kitap bilgilerini girin</p>
              </div>
              <button onClick={closeModal} className="p-2 text-slate-600 hover:text-white hover:bg-white/[0.06] rounded-lg transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Kitap Adı</label>
                  <input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0a0e18] border border-white/[0.08] rounded-xl text-sm text-white outline-none transition-all duration-200 hover:border-white/[0.15] focus:!border-indigo-500 focus:!shadow-[0_0_0_3px_rgba(99,102,241,0.1)]"
                    placeholder="Kitap adını girin"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Yazar</label>
                  <input
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0a0e18] border border-white/[0.08] rounded-xl text-sm text-white outline-none transition-all duration-200 hover:border-white/[0.15] focus:!border-indigo-500 focus:!shadow-[0_0_0_3px_rgba(99,102,241,0.1)]"
                    placeholder="Yazar adını girin"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Fiyat (₺)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#0a0e18] border border-white/[0.08] rounded-xl text-sm text-white outline-none transition-all duration-200 hover:border-white/[0.15] focus:!border-indigo-500 focus:!shadow-[0_0_0_3px_rgba(99,102,241,0.1)]"
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Kapak URL</label>
                  <input
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="Otomatik oluşturulur"
                    className="w-full px-3.5 py-2.5 bg-[#0a0e18] border border-white/[0.08] rounded-xl text-sm text-white outline-none transition-all duration-200 hover:border-white/[0.15] placeholder:text-slate-700 focus:!border-indigo-500 focus:!shadow-[0_0_0_3px_rgba(99,102,241,0.1)]"
                  />
                </div>
              </div>
            </div>
            <div className="p-6 flex gap-3 border-t border-white/[0.06] bg-white/[0.01]">
              <button
                onClick={closeModal}
                className="flex-1 py-2.5 text-sm text-slate-500 font-medium hover:text-white hover:bg-white/[0.05] rounded-xl transition-all duration-200"
              >
                İptal
              </button>
              <button
                onClick={handleAddBook}
                className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/15"
              >
                {editingBook ? 'Güncelle' : 'Ekle'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;