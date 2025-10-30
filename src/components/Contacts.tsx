import locGif from './loc.gif';
import clocGif from './cloc.gif';

export default function Contacts() {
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
    <section className="bg-white">
      <div className="flex flex-col lg:flex-row h-[calc(100vh-5rem)]">
        {/* Левая панель с контактами */}
        <div className="w-full lg:w-[55%] bg-white p-10 lg:p-14 xl:p-16 flex flex-col overflow-y-auto">
          {/* Заголовок */}
          <div className="flex items-center gap-4 mb-12">
            <img 
              src={locGif} 
              alt="location" 
              className="w-12 h-12 lg:w-16 lg:h-16 flex-shrink-0"
              style={{ 
                filter: 'sepia(100%) saturate(500%) hue-rotate(25deg) brightness(0.8) contrast(1.1)'
              }}
            />
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-brown-9000">
              Бізбен байланыс
            </h2>
          </div>

          {/* Время работы */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-3">
              <img 
                src={clocGif} 
                alt="clock" 
                className="w-10 h-10 lg:w-12 lg:h-12 flex-shrink-0"
                style={{ 
                  filter: 'sepia(100%) saturate(500%) hue-rotate(25deg) brightness(0.8) contrast(1.1)'
                }}
              />
              <h3 className="text-xl lg:text-2xl font-semibold text-black">
                жұмыс графигі
              </h3>
            </div>
            <p className="text-base lg:text-lg text-black ml-11">
              24/7 демалыссыз ашық
            </p>
          </div>

          {/* Адреса */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={locGif} 
                alt="location" 
                className="w-10 h-10 lg:w-12 lg:h-12 flex-shrink-0"
                style={{ 
                  filter: 'sepia(100%) saturate(500%) hue-rotate(25deg) brightness(0.8) contrast(1.1)'
                }}
              />
              <h3 className="text-xl lg:text-2xl font-semibold text-black">
                адрес
              </h3>
            </div>
            <div className="space-y-2.5 ml-11">
              {addresses.map((address, index) => (
                <p key={index} className="text-base lg:text-lg text-black leading-relaxed">
                  {address}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Правая панель с картой */}
        <div className="w-full lg:w-[45%] relative bg-white p-6 lg:p-8">
          <div className="w-full h-full rounded-2xl overflow-hidden shadow-lg">
            {/* Карта 2GIS через iframe */}
            <iframe
              src="https://2gis.kz/shymkent/geo/70030076131128764"
              className="w-full h-full border-0"
              allowFullScreen
              title="Карта с адресами"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

