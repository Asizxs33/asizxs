import { Category, Language } from '../types/menu';

interface CategoryNavProps {
  categories: Category[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  language: Language;
}

export default function CategoryNav({ categories, activeCategory, setActiveCategory, language }: CategoryNavProps) {
  const getCategoryName = (category: Category) => {
    if (language === 'kz') return category.nameKz;
    if (language === 'ru') return category.nameRu;
    return category.name;
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 overflow-x-auto py-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg font-medium whitespace-nowrap transition-all ${
                activeCategory === category.id
                  ? 'bg-amber-700 text-white shadow-md'
                  : 'bg-gray-50 text-gray-700 hover:bg-amber-50 hover:text-amber-800'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{getCategoryName(category)}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
