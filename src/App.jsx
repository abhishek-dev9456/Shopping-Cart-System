import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";

function App() {
  const [showCart, setShowCart] = useState(false);

  return (
    <div>
      <Navbar onCartClick={() => setShowCart(true)} onHomeClick={() => setShowCart(false)} />
      
      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <ProductList />
      )}
    </div>
  );
}

export default App;