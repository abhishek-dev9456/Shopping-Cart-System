import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import plantArray from "../data/index";
import "./ProductList.css";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isAlreadyInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-container">
      {plantArray.map((category, index) => (
        <section key={index} className="category-section">
          <div className="category-header">
            <h1 className="category-title">{category.category}</h1>
          </div>

          <div className="plants-grid">
            {category.plants.map((plant, plantIndex) => {
              const added = isAlreadyInCart(plant.name);

              return (
                <div key={plantIndex} className="plant-card">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="plant-image"
                  />
                  <div className="plant-info">
                    <h2 className="plant-name">{plant.name}</h2>
                    <p className="plant-description">{plant.description}</p>
                    <div className="plant-footer">
                      <span className="plant-cost">{plant.cost}</span>
                      <button
                        type="button"
                        className="add-to-cart-btn"
                        disabled={added}
                        onClick={() => handleAddToCart(plant)}
                      >
                        {added ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;