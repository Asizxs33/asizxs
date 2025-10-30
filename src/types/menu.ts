export interface MenuItem {
  id: number;
  name: string;
  nameKz: string;
  nameRu: string;
  price: number;
  image: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  nameKz: string;
  nameRu: string;
  icon: string;
}

export type Language = 'kz' | 'ru' | 'en';
