/**
 * AuthBackground
 * Login ve Register sayfalarında kullanılan dekoratif arka plan katmanı.
 * İki sayfada tekrarlanan JSX buraya taşındı.
 */

interface AuthBackgroundProps {
  /** Birincil ışıma rengi (tailwind opacity sınıfı ile) */
  primaryColor?: string;
  /** İkincil ışıma rengi */
  secondaryColor?: string;
}

export default function AuthBackground({
  primaryColor = 'bg-indigo-500/5',
  secondaryColor = 'bg-purple-500/5',
}: AuthBackgroundProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className={`absolute top-1/4 left-1/4 w-96 h-96 ${primaryColor} rounded-full blur-[120px]`} />
      <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 ${secondaryColor} rounded-full blur-[100px]`} />
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          backgroundImage: 'radial-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
}
