export default function Logo() {
  return (
    <img 
      src="/src/components/logo.png" 
      alt="Habibi logo" 
      className="h-23 w-40"
      onError={(e) => {
        // Fallback если изображение не загрузится
        e.currentTarget.style.display = 'none';
        const fallback = e.currentTarget.nextElementSibling as HTMLElement;
        if (fallback) fallback.style.display = 'block';
      }}
    />
  );
}

