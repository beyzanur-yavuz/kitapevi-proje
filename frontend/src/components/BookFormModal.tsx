import { X } from 'lucide-react';
import type { Book, BookFormData } from '../types/book';

interface BookFormModalProps {
  editingBook: Book | null;
  formData: BookFormData;
  onFormChange: (data: BookFormData) => void;
  onSubmit: () => void;
  onClose: () => void;
}

/**
 * BookFormModal
 * Kitap ekleme ve düzenleme işlemleri için modal bileşeni.
 * Dashboard'un sorumluluğundan ayrılarak kendi dosyasına taşındı.
 */
export default function BookFormModal({
  editingBook,
  formData,
  onFormChange,
  onSubmit,
  onClose,
}: BookFormModalProps) {
  const isEditing = editingBook !== null;

  const handleFieldChange = (field: keyof BookFormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      onFormChange({ ...formData, [field]: e.target.value });

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-[#131a27] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 max-w-md w-full overflow-hidden animate-slide-up">

        {/* Başlık */}
        <div className="p-6 border-b border-white/[0.06] flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {isEditing ? 'Kitap Düzenle' : 'Yeni Kitap Ekle'}
            </h2>
            <p className="text-xs text-slate-600 mt-1">Kitap bilgilerini girin</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-600 hover:text-white hover:bg-white/[0.06] rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Alanları */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Kitap Adı"
              value={formData.title}
              placeholder="Kitap adını girin"
              onChange={handleFieldChange('title')}
            />
            <FormField
              label="Yazar"
              value={formData.author}
              placeholder="Yazar adını girin"
              onChange={handleFieldChange('author')}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Fiyat (₺)"
              value={formData.price}
              placeholder="0.00"
              type="number"
              onChange={handleFieldChange('price')}
            />
            <FormField
              label="Kapak URL"
              value={formData.image}
              placeholder="Otomatik oluşturulur"
              onChange={handleFieldChange('image')}
            />
          </div>
        </div>

        {/* Eylemler */}
        <div className="p-6 flex gap-3 border-t border-white/[0.06] bg-white/[0.01]">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm text-slate-500 font-medium hover:text-white hover:bg-white/[0.05] rounded-xl transition-all duration-200"
          >
            İptal
          </button>
          <button
            onClick={onSubmit}
            className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/15"
          >
            {isEditing ? 'Güncelle' : 'Ekle'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Yardımcı — tekrarlanan form alanı şablonu
// ---------------------------------------------------------------------------
interface FormFieldProps {
  label: string;
  value: string;
  placeholder: string;
  type?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function FormField({ label, value, placeholder, type = 'text', onChange }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full px-3.5 py-2.5 bg-[#0a0e18] border border-white/[0.08] rounded-xl text-sm text-white outline-none transition-all duration-200 hover:border-white/[0.15] focus:!border-indigo-500 focus:!shadow-[0_0_0_3px_rgba(99,102,241,0.1)] placeholder:text-slate-700"
      />
    </div>
  );
}
