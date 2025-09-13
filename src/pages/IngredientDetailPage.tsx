import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import dishesData from "../data/dishes.json";

const IngredientDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dish = dishesData.find((d) => d.id === Number(id));
  const navigate = useNavigate();

  if (!dish) return <div>Dish not found</div>;

  const mockIngredients = [
    { name: "Paneer", quantity: "200g" },
    { name: "Onion", quantity: "100g" },
    { name: "Capsicum", quantity: "50g" }
  ];

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>Back</button>
      <h2>{dish.name}</h2>
      <p>{dish.description}</p>
      <h3>Ingredients:</h3>
      <ul>
        {mockIngredients.map((ing, idx) => (
          <li key={idx}>{ing.name} - {ing.quantity}</li>
        ))}
      </ul>
    </div>
  );
};

export default IngredientDetailPage;
