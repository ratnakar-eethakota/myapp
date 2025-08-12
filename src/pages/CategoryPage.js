import React from "react";
import { useParams } from "react-router-dom";
import "./CategoryPage.css";

const menuItems = {
  burgers: [
    { name: "Veggie Burger", price: 99 },
    { name: "Chicken Burger", price: 129 },
  ],
  fries: [
    { name: "Cheese Fries", price: 79 },
    { name: "Spicy Fries", price: 89 },
  ],
  desserts: [
    { name: "Brownie", price: 69 },
    { name: "Ice Cream", price: 59 },
  ],
  drinks: [
    { name: "Coke", price: 39 },
    { name: "Lemonade", price: 49 },
  ],
};

function CategoryPage() {
  const { type } = useParams();
  const items = menuItems[type] || [];

  return (
    <div className="category-page">
      <h2>{type.charAt(0).toUpperCase() + type.slice(1)}</h2>
      <div className="item-list">
        {items.map((item, idx) => (
          <div className="item-card" key={idx}>
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
