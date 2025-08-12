import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Intro from "./pages/Intro";
import Login from "./pages/Login";
import MenuHome from "./pages/MenuHome";
import CategoryPage from "./pages/CategoryPage";
import Cart from "./pages/Cart";
import OrderForm from "./pages/OrderForm";
import OrderSuccess from "./pages/OrderSuccess";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<MenuHome />} />
        <Route path="/category/:type" element={<CategoryPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<OrderForm />} />
        <Route path="/success" element={<OrderSuccess />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
