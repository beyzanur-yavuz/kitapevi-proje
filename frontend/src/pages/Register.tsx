import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { UserPlus, Mail, Lock, Loader2, ArrowLeft, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await api.register(email, password);
      alert('Kayıt başarılı! Giriş yapabilirsiniz.');
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Kayıt işlemi başarısız oldu.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Dekoratif arka plan elemanları */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: 'radial-gradient(rgba(16, 185, 129, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 w-full max-w-[440px] px-6 animate-slide-up">
        {/* Geri Dön */}
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-white mb-8 transition-all duration-200 text-sm font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          Giriş Sayfasına Dön
        </Link>

        {/* Logo / Branding */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/20 mb-6 shadow-lg shadow-emerald-500/10" style={{ animation: 'float 3s ease-in-out infinite' }}>
            <ShieldCheck className="w-10 h-10 text-emerald-400" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Hesap Oluştur
          </h1>
          <p className="text-sm text-slate-500 font-medium tracking-wide">
            Kitapevi'ne hemen katılın
          </p>
        </div>

        {/* Register Card */}
        <div className="glass-strong rounded-3xl p-8 shadow-2xl shadow-black/20">
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">E-Posta Adresi</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-600 group-focus-within:text-emerald-400 transition-colors duration-300" />
                <input
                  type="email"
                  className="w-full bg-[#0d1117] border border-[#1e293b] rounded-xl py-3.5 pl-12 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-700 hover:border-slate-600 focus:!border-emerald-500 focus:!shadow-[0_0_0_3px_rgba(16,185,129,0.15),0_0_20px_rgba(16,185,129,0.1)]"
                  placeholder="ornek@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Şifre</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-600 group-focus-within:text-emerald-400 transition-colors duration-300" />
                <input
                  type="password"
                  className="w-full bg-[#0d1117] border border-[#1e293b] rounded-xl py-3.5 pl-12 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-slate-700 hover:border-slate-600 focus:!border-emerald-500 focus:!shadow-[0_0_0_3px_rgba(16,185,129,0.15),0_0_20px_rgba(16,185,129,0.1)]"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>
              <p className="text-[11px] text-slate-600 font-medium ml-1 flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-slate-600" />
                En az 6 karakter olmalıdır
              </p>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-xs font-medium bg-red-500/8 py-3 px-4 rounded-xl border border-red-500/15 animate-fade-in">
                <div className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              style={{ boxShadow: '0 0 30px rgba(16, 185, 129, 0.1)' }}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <UserPlus size={18} />
                  Hesabı Oluştur
                  <ArrowRight size={16} className="ml-1 opacity-60" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-slate-600 text-sm">
            Zaten hesabınız var mı?{' '}
            <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors duration-200">
              Giriş Yapın
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}