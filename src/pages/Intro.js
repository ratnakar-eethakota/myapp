import React from "react";
import { Link } from "react-router-dom";
import "./Intro.css";

function Intro() {
  return (
    <div className="intro">
      <h1>🍔 Welcome to Burger Factory 🍟</h1>
      <p>Your ultimate burger destination!</p>
      <Link to="/login" className="btn">Login</Link>
    </div>
  );
}

export default Intro;
