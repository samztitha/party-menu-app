import React, { useState } from "react";
import DishCard, { Dish } from "../components/DishCard";
import dishes from "../data/dishes.json";

const DishListPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedDishId, setSelectedDishId] = useState<number | null>(null);

  // Get categories
  const categories = ["ALL", ...Array.from(new Set(dishes.map((d: Dish) => d.category.name)))];

  // Filter logic
  const filteredDishes = dishes.filter(
    (dish: Dish) => selectedCategory === "ALL" || dish.category.name === selectedCategory
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dish List</h1>

      {/* Category filter */}
      <div className="flex flex-wrap gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-lg font-medium ${
              selectedCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Dish Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredDishes.map((dish: Dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            isSelected={selectedDishId === dish.id}
            onSelect={() => setSelectedDishId(dish.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default DishListPage;
