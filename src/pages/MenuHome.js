import React from "react";
import { Link } from "react-router-dom";
import "./MenuHome.css";

const categories = [
  {
    name: "Burgers",
    image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Fries",
    image: "https://images.pexels.com/photos/1556688/pexels-photo-1556688.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Desserts",
    image: "https://images.pexels.com/photos/4109793/pexels-photo-4109793.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    name: "Drinks",
    image: "https://images.pexels.com/photos/8679436/pexels-photo-8679436.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];


function MenuHome() {
  return (
    <div className="menu-home">
      <h2>Menu Categories</h2>
      <div className="menu-cards">
        {categories.map((cat) => (
          <Link to={`/category/${cat.name.toLowerCase()}`} key={cat.name} className="menu-card">
            <img src={cat.image} alt={cat.name} />
            <div className="menu-card-label">{cat.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MenuHome;
