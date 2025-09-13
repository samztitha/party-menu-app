export type Dish = {
  id: number;
  name: string;
  mealType: string;
  type: string;
  description: string;
  category: { id: number; name: string; image: string };
  dishType: string;
};
