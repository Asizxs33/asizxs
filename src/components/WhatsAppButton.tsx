import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const phoneNumber = '+77001234567';
    const message = 'Сәлеметсіз бе! Мен тапсырыс беруге қызығушылық танытып отырмын.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-amber-800 hover:bg-amber-700 text-white rounded-full px-6 py-4 shadow-2xl hover:shadow-xl transition-all duration-300 flex items-center space-x-3 z-50 group animate-pulse hover:animate-none"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-semibold text-lg">
        Тапсырыс беру
      </span>
    </button>
  );
}
