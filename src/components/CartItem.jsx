import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";
import "./CartItem.css";

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    let total = 0;
    cartItems.forEach(item => {
      total += parseFloat(item.cost.substring(1)) * item.quantity;
    });
    return total;
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({ name: item.name, quantity: item.quantity - 1 })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const handleCheckout = () => {
    alert("Checkout feature coming soon!");
  };

  return (
    <div className="cart-container">
      <h2 className="cart-heading">
        Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
      </h2>

      {cartItems.length === 0 ? (
        <p style={{ color: "#94a3b8" }}>
          Aapka cart abhi khaali hai. Pehle koi plant add karein.
        </p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item) => {
            const price = parseFloat(item.cost.substring(1));
            const itemTotal = price * item.quantity;

            return (
              <div className="cart-item" key={item.name}>
                <img
                  className="cart-item-image"
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-cost">Price: {item.cost}</div>

                  <div className="cart-item-quantity">
                    <button
                      type="button"
                      className="cart-item-button"
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>
                    <span className="cart-item-quantity-value">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="cart-item-button"
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-item-total">
                    Total: ${itemTotal.toFixed(2)}
                  </div>

                  <button
                    type="button"
                    className="cart-item-delete"
                    onClick={() => handleRemove(item)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="cart-actions">
        <button
          type="button"
          className="continue-btn"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
        <button
          type="button"
          className="checkout-btn"
          onClick={handleCheckout}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartItem;