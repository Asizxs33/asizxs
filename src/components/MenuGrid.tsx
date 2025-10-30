import { MenuItem, Language } from '../types/menu';

interface MenuGridProps {
  items: MenuItem[];
  language: Language;
}

export default function MenuGrid({ items, language }: MenuGridProps) {
  const getItemName = (item: MenuItem) => {
    if (language === 'kz') return item.nameKz;
    if (language === 'ru') return item.nameRu;
    return item.name;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('kk-KZ').format(price);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer border-2 border-amber-200/50 hover:border-amber-400/70 transform hover:-translate-y-2 relative"
          >
            {/* Декоративный элемент в углу */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-100/40 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100/30">
                <img
                  src={item.image}
                  alt={getItemName(item)}
                  className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700 ease-out"
                />
                {/* Градиентный оверлей */}
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Бейдж с ценой на изображении */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border-2 border-amber-200">
                <span className="text-amber-800 font-bold text-base">
                  {formatPrice(item.price)} ₸
                </span>
              </div>
            </div>
            
            <div className="p-6 bg-white">
              <h3 className="font-bold text-amber-900 text-xl mb-1 line-clamp-2 group-hover:text-amber-700 transition-colors leading-tight">
                {getItemName(item)}
              </h3>
              
              {/* Декоративная линия */}
              <div className="w-12 h-1 bg-gradient-to-r from-amber-600 to-amber-400 rounded-full mt-3 mb-4 opacity-60 group-hover:opacity-100 group-hover:w-16 transition-all duration-300"></div>
              
              {/* Дополнительная информация можно добавить здесь */}
              <div className="flex items-center mt-4">
                <div className="flex-1">
                  <div className="h-2 bg-amber-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full w-0 group-hover:w-full transition-all duration-700"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
