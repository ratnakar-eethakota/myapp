import React from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      <p>Item: Veggie Burger x1</p>
      <p>Total: ₹99</p>
      <Link to="/order" className="btn">Place Order</Link>
    </div>
  );
}

export default Cart;
