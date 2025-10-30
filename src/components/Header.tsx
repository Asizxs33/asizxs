import { Globe, MapPin, ChevronDown } from 'lucide-react';
import { Language } from '../types/menu';
import { useState } from 'react';
import Logo from './Logo';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Header({ language, setLanguage }: HeaderProps) {
  const [showLanguages, setShowLanguages] = useState(false);
  const [showCities, setShowCities] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Шымкент');

  const languages = [
    { code: 'kz' as Language, label: 'Қазақша' },
    { code: 'ru' as Language, label: 'Русский' },
    { code: 'en' as Language, label: 'English' }
  ];

  const cities = ['Алматы', 'Астана', 'Шымкент'];

  const getLanguageLabel = () => {
    const lang = languages.find(l => l.code === language);
    return lang ? lang.code.toUpperCase() : 'KZ';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="w-full px-0">
        <div className="flex items-center h-20 gap-8">
          <div className="flex items-center pl-4">
            <Logo />
          </div>

          <div className="flex items-center space-x-4 ml-auto pr-4">
            {/* Выбор города */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowCities(!showCities);
                  setShowLanguages(false);
                }}
                className="flex items-center space-x-2 text-gray-700 hover:text-amber-800 transition-colors bg-gray-50 hover:bg-amber-50 px-4 py-2 rounded-lg"
              >
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium">{selectedCity}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {showCities && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl py-2 animate-fadeIn">
                  {cities.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        setShowCities(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-amber-50 transition-colors ${
                        selectedCity === city ? 'bg-amber-100 text-amber-800 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Выбор языка */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowLanguages(!showLanguages);
                  setShowCities(false);
                }}
                className="flex items-center space-x-2 text-gray-700 hover:text-amber-800 transition-colors bg-gray-50 hover:bg-amber-50 px-4 py-2 rounded-lg"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium">{getLanguageLabel()}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {showLanguages && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl py-2 animate-fadeIn">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLanguages(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-amber-50 transition-colors ${
                        language === lang.code ? 'bg-amber-100 text-amber-800 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
