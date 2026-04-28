import { AlertTriangle, Sparkles, RefreshCw } from 'lucide-react';

interface AdminActionsProps {
  actionLoading: string | null;
  onCorrupt: () => void;
  onClean: () => void;
  onReset: () => void;
}

/**
 * AdminActions
 * Admin sidebar'ındaki üç tehlikeli aksiyon butonunu (corrupt / clean / reset) barındırır.
 * Dashboard'un UI mantığından ayrıldı.
 */
export default function AdminActions({ actionLoading, onCorrupt, onClean, onReset }: AdminActionsProps) {
  return (
    <div className="p-3 border-t border-white/[0.06] space-y-1.5">
      <ActionButton
        label="Saçma Veri Ekle"
        isLoading={actionLoading === 'corrupt'}
        onClick={onCorrupt}
        spinnerColor="border-purple-400"
        textColor="text-purple-400"
        hoverBg="hover:bg-purple-500/8"
        borderColor="border-purple-500/12"
        icon={<AlertTriangle className="w-3.5 h-3.5" />}
      />
      <ActionButton
        label="Saçma Veriyi Sil"
        isLoading={actionLoading === 'clean'}
        onClick={onClean}
        spinnerColor="border-cyan-400"
        textColor="text-cyan-400"
        hoverBg="hover:bg-cyan-500/8"
        borderColor="border-cyan-500/12"
        icon={<Sparkles className="w-3.5 h-3.5" />}
      />
      <ActionButton
        label="Sistemi Sıfırla"
        isLoading={actionLoading === 'reset'}
        onClick={onReset}
        spinnerColor="border-amber-400"
        textColor="text-amber-400"
        hoverBg="hover:bg-amber-500/8"
        borderColor="border-amber-500/12"
        icon={<RefreshCw className="w-3.5 h-3.5" />}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Yardımcı — tek bir eylem butonu
// ---------------------------------------------------------------------------
interface ActionButtonProps {
  label: string;
  isLoading: boolean;
  onClick: () => void;
  spinnerColor: string;
  textColor: string;
  hoverBg: string;
  borderColor: string;
  icon: React.ReactNode;
}

function ActionButton({ label, isLoading, onClick, spinnerColor, textColor, hoverBg, borderColor, icon }: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={`w-full flex items-center justify-center gap-2 py-2.5 text-[11px] font-semibold ${textColor} ${hoverBg} rounded-xl border ${borderColor} transition-all duration-200 disabled:opacity-40`}
    >
      {isLoading ? (
        <div className={`w-3.5 h-3.5 border-2 ${spinnerColor} border-t-transparent rounded-full animate-spin`} />
      ) : icon}
      {label}
    </button>
  );
}
