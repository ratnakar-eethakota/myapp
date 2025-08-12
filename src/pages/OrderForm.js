import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OrderForm.css";

function OrderForm() {
  const [details, setDetails] = useState({ name: "", address: "" });
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (details.name && details.address) {
      navigate("/success");
    } else {
      alert("Please fill all fields.");
    }
  };

  return (
    <div className="order-form">
      <h2>Enter Delivery Details</h2>
      <input
        type="text"
        placeholder="Your Name"
        value={details.name}
        onChange={(e) => setDetails({ ...details, name: e.target.value })}
      />
      <input
        type="text"
        placeholder="Address"
        value={details.address}
        onChange={(e) => setDetails({ ...details, address: e.target.value })}
      />
      <button onClick={handleSubmit}>Confirm Order</button>
    </div>
  );
}

export default OrderForm;
