import { MapPin, Clock } from 'lucide-react';

export default function Footer() {
  const addresses = [
    'Қонаев даңғылы, 31/3',
    'Момышұлы даңғылы, 5',
    'Республика даңғылы, 40/2',
    'Байтурсынов көшесі, 81/1',
    'Жәнібеков көшесі, 67а',
    'Адырбеков көшесі, 54/1',
    'Қожанов көшесі, 2/6',
    '16 ықшам ауданы, 44/1',
    'Нұрсат ықшам ауданы, 92'
  ];

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Контакты */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-green-400">Бізбен байланыс</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Clock className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-lg">Жұмыс уақыты</p>
                  <p className="text-gray-300">24/7 демалыссыз ашық</p>
                </div>
              </div>
            </div>
          </div>

          {/* Адреса */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-green-400">Біздің мекенжайлар</h3>
            <div className="grid gap-3">
              {addresses.map((address, index) => (
                <div key={index} className="flex items-start space-x-3 group">
                  <MapPin className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-300 group-hover:text-white transition-colors">
                    {address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Нижняя часть */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>қ</span>
              </div>
              <div>
                <h2 className="text-xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>Қаусар</h2>
                <p className="text-sm text-gray-400">Шайханалар желісі</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              ©2025 Қаусар шайханалар желісі
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


