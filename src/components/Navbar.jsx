import React from "react";
import { useSelector } from "react-redux";
import "./Navbar.css";

function Navbar({ onCartClick, onHomeClick }) {
  const cartItems = useSelector((state) => state.cart.items);

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="navbar bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-10 text-slate-100">
      <div
        className="logo text-xl font-bold text-emerald-400"
        onClick={onHomeClick}
        style={{ cursor: "pointer" }}
      >
        <a
          href="/home"
          onClick={(e) => {
            e.preventDefault();
            onHomeClick?.();
          }}
        >
          Plant Nursary
        </a>
      </div>

      <div className="nav_items flex flex-wrap items-center gap-6 text-sm font-medium text-slate-300">
        <a
          href="/home"
          onClick={(e) => {
            e.preventDefault();
            onHomeClick?.();
          }}
          className="hover:text-emerald-400 transition"
        >
          Home
        </a>
        <a href="#feature_plant" className="hover:text-emerald-400 transition">
          Feature Plants
        </a>
        <a href="#support" className="hover:text-emerald-400 transition">
          Support
        </a>
        <a href="#contact" className="hover:text-emerald-400 transition">
          Contact Us
        </a>
      </div>

      <div className="cart-system">
        <button
          type="button"
          onClick={onCartClick}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer"
        >
          Cart ({totalQuantity})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;