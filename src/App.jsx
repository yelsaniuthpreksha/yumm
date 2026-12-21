
import React from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import "./App.css";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Korean from "./Korean";
import AboutUs from "./AboutUs";
import Cart from "./Cart"; 
import SignUp from "./SignUp";

function App() {
  let cartItems = useSelector((globalState) => globalState.cart) || [];

  return (
    <BrowserRouter>
      <nav className="navbar">
        {/* Brand Logo / Name */}
        <NavLink to="/" className="nav-brand">
          Yumm<span>!!</span>
        </NavLink>

        {/* Menu Bar Buttons */}
        <div className="nav-links">
          <NavLink to="/" className="nav-btn">Home</NavLink>
          <NavLink to="/veg" className="nav-btn">Veg</NavLink>
          <NavLink to="/nonveg" className="nav-btn">Non-Veg</NavLink>
          <NavLink to="/korean" className="nav-btn">Korean</NavLink>
          <NavLink to="/aboutus" className="nav-btn">About Us</NavLink>
          <NavLink to="/signup" className="nav-btn">Sign Up</NavLink>
        </div>

        {/* Cart Button */}
        <NavLink to="/cart" className="nav-btn nav-cart-btn">
          Cart ({cartItems.length})
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/korean" element={<Korean />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart cartItems={cartItems.length} />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;