import { menuItems, categories } from '../data/menuData';
import { Language, Category } from '../types/menu';

interface FeaturedDishesProps {
  language: Language;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  onItemClick?: () => void;
}

export default function FeaturedDishes({ language, activeCategory, setActiveCategory, onItemClick }: FeaturedDishesProps) {
  const getCategoryName = (category: Category) => {
    if (language === 'kz') return category.nameKz;
    if (language === 'ru') return category.nameRu;
    return category.name;
  };

  const getTitle = () => {
    if (language === 'kz') return 'Категориялар';
    if (language === 'ru') return 'Категории';
    return 'Categories';
  };

  const getServiceFee = () => {
    if (language === 'kz') return 'Қызмет көрсету — 12%';
    if (language === 'ru') return 'Сервисный сбор — 12%';
    return 'Service Fee — 12%';
  };

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (onItemClick) {
      onItemClick();
    }
  };

  // Получаем изображение первого элемента категории для фона
  const getCategoryImage = (categoryId: string) => {
    const firstItem = menuItems.find(item => item.category === categoryId);
    return firstItem?.image || '';
  };

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">{getTitle()}</h2>
          <div className="text-sm text-gray-600 bg-amber-50 px-4 py-2 rounded-lg border border-amber-200">
            {getServiceFee()}
          </div>
        </div>

        <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            const categoryImage = getCategoryImage(category.id);
            return (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className="flex-shrink-0 w-40 cursor-pointer group"
              >
                <div className={`w-40 h-40 rounded-full overflow-hidden bg-white shadow-lg group-hover:shadow-2xl transition-all duration-300 border-4 ${
                  isActive 
                    ? 'border-amber-600 shadow-amber-600/30' 
                    : 'border-amber-50 group-hover:border-amber-200'
                }`}>
                  {categoryImage && (
                    <img
                      src={categoryImage}
                      alt={getCategoryName(category)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                </div>
                <div className="text-center mt-3">
                  <p className={`text-sm font-medium line-clamp-2 ${
                    isActive ? 'text-amber-800 font-semibold' : 'text-gray-900'
                  }`}>
                    {getCategoryName(category)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
