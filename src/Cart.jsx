import React from "react";
import { useSelector, useDispatch } from "react-redux";
import "./Cart.css";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify";
import { clearCart, decreaseQty, incrementCart, removeFromCart } from "./CartSlice";
import "react-toastify/dist/ReactToastify.css";

function Cart() {
  // Read cart items added from Veg, NonVeg, and Korean via Redux
  const cartItems = useSelector((state) => state.cart.items || state.cart || []);
 // Calculate total cost of all items
  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
 let dispatch = useDispatch();
  return (

    <div className="cart-container">
      <h2>Your Cart ({cartItems.length} items)</h2>
 <ToastContainer position="top-right" autoClose={5000} />

      {cartItems.length === 0 ? (
        <p className="empty-msg">Your cart and stomach both are empty. explore the menu!</p>
      ) : (
        <>
        <button onClick={() => {dispatch(clearCart());toast.error(`All products removed from cart successfully!`);}}> clear </button>
          <div className="cart-list">
            {cartItems.map((item) => {
              const qty = item.quantity || 1;
              return (
                <div className="cart-item" key={item.id}>
                  {/* Dish Image */}
                  <img src={item.image} alt={item.name} className="cart-img" />

                  {/* Dish Name & Unit Price */}
                  <div className="cart-details">
                    <h3>{item.name}</h3>
                    <p>Price: ₹{item.price}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="cart-qty">
                    <button
                      onClick={() => {
                        dispatch(incrementCart(item));
                        toast.success(`Product ${item.name} quantity increased by 1!`);
                      }}
                    >
                      +
                    </button>
                    <span>{qty}</span>
                    <button
                      onClick={() => {
                        dispatch(decreaseQty(item));
                        toast.error(`Product ${item.name} quantity decreased by 1!`);
                      }}
                    >
                      -
                    </button>
                  </div>
                  {/* Item Total Price */}
                  <div className="cart-item-total">
                    <strong>₹{item.price * qty}</strong>
                  </div>

                  {/* Remove Button */}
                  <button onClick={() => {dispatch(removeFromCart(item));toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>

                </div>
              );
            })}
          </div>

          {/* Grand Total Footer */}
          <div className="cart-footer">
            <h3>Total Cost: ₹{totalCost}</h3>
            <button
              className="order-btn"
              onClick={() => alert(`Order Placed! Total: ₹${totalCost}`)}
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;