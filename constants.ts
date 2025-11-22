export interface MealImage {
  id: number;
  url: string;
  alt: string;
}

// High quality food images with consistent color grading potential
export const MEAL_IMAGES: MealImage[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop", alt: "Healthy Bowl" },
  { id: 2, url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop", alt: "Pizza" },
  { id: 3, url: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=600&auto=format&fit=crop", alt: "Toast" },
  { id: 4, url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=600&auto=format&fit=crop", alt: "Pancakes" },
  { id: 5, url: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=600&auto=format&fit=crop", alt: "Pasta" },
  { id: 6, url: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=600&auto=format&fit=crop", alt: "Sushi" },
  { id: 7, url: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=600&auto=format&fit=crop", alt: "Breakfast" },
  { id: 8, url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop", alt: "BBQ" },
  { id: 9, url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop", alt: "Salad" },
  { id: 10, url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop", alt: "Steak" },
  { id: 11, url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop", alt: "Veggies" },
  { id: 12, url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop", alt: "Dessert" },
  { id: 13, url: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?q=80&w=600&auto=format&fit=crop", alt: "Burger" },
  { id: 14, url: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=600&auto=format&fit=crop", alt: "French Toast" },
  { id: 15, url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop", alt: "Pizza Detail" },
  { id: 16, url: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=600&auto=format&fit=crop", alt: "Curry" },
];