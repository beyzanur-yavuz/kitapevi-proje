import { TrendingUp, DollarSign } from 'lucide-react';

interface RevenueCardProps {
  totalRevenue: number;
}

/**
 * RevenueCard
 * Admin sidebar'ında toplam geliri gösteren kart bileşeni.
 */
export default function RevenueCard({ totalRevenue }: RevenueCardProps) {
  return (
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
  );
}
