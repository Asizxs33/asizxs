import { UtensilsCrossed } from 'lucide-react';

interface HeroProps {
  onMenuClick: () => void;
}

export default function Hero({ onMenuClick }: HeroProps) {
  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-[1800px] mx-auto">
        <div
          className="relative h-[700px] rounded-[32px] overflow-hidden bg-cover bg-center shadow-xl"
          style={{
            backgroundImage: "url('/src/components/hero.webp')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/50"></div>

          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            {/* Логотип вверху */}
            <div className="mb-6 -mt-32">
              <img 
                src="/src/components/logo1.png" 
                alt="Habibi Logo" 
                className="h-32 w-auto mx-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            {/* Надпись */}
            <h1 className="text-white text-5xl md:text-7xl font-black mb-4 tracking-wide" style={{ 
              fontFamily: 'Playfair Display, serif',
              textShadow: '0 6px 30px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.5)',
              color: 'white',
              letterSpacing: '0.05em',
              fontWeight: '900'
            }}>
              Habibi coffee
            </h1>

            <p className="text-white text-xl md:text-2xl mb-12 font-light tracking-wide">
              жайлылық пен бақыт мекені...
            </p>

            <button
              onClick={onMenuClick}
              className="bg-gradient-to-r from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-2xl hover:shadow-amber-600/30 transform hover:scale-105 flex items-center space-x-3 border-2 border-amber-600/40 backdrop-blur-sm"
            >
              <UtensilsCrossed className="w-6 h-6" />
              <span>Мәзір</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
