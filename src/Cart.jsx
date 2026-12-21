
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import "./Cart.css";

import { toast, ToastContainer } from "react-toastify";

import {
  clearCart,
  decreaseQty,
  incrementCart,
  removeFromCart,
} from "./CartSlice";

import { QRCode } from "react-qr-code";

import "react-toastify/dist/ReactToastify.css";

function Cart() {

  const dispatch = useDispatch();

  // QR code visibility
  const [showQR, setShowQR] = useState(false);

  // Get cart items from Redux
  const cartItems = useSelector(
    (state) => state.cart.items || state.cart || []
  );

  // Calculate total amount
  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  // Place Order
  const handlePlaceOrder = () => {

    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setShowQR(true);

    toast.success("Order initiated! Scan QR code to pay.");
  };

  // Clear Cart
  const handleClearCart = () => {
    dispatch(clearCart());
    setShowQR(false);

    toast.error("All products removed from cart successfully!");
  };

  return (
    <div className="cart-container">

      <h1>The Total Amount: ₹{totalCost}</h1>

      <h2>Your Cart ({cartItems.length} items)</h2>

      <ToastContainer position="top-right" autoClose={5000} />

      {cartItems.length === 0 ? (

        <p className="empty-msg">
          Your cart and stomach both are empty. Explore the menu!
        </p>

      ) : (

        <>

          {/* Clear Cart Button */}
          <button onClick={handleClearCart}>
            Clear Cart
          </button>

          {/* Cart Items */}
          <div className="cart-list">

            {cartItems.map((item) => {

              const qty = item.quantity || 1;

              return (

                <div className="cart-item" key={item.id}>

                  {/* Dish Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-img"
                  />

                  {/* Dish Details */}
                  <div className="cart-details">

                    <h3>{item.name}</h3>

                    <p>Price: ₹{item.price}</p>

                  </div>

                  {/* Quantity Controls */}
                  <div className="cart-qty">

                    <button
                      onClick={() => {
                        dispatch(incrementCart(item));
                        setShowQR(false);
                        toast.success(
                          `${item.name} quantity increased`
                        );
                      }}
                    >
                      +
                    </button>

                    <span>{qty}</span>

                    <button
                      onClick={() => {
                        dispatch(decreaseQty(item));
                        setShowQR(false);
                        toast.error(
                          `${item.name} quantity decreased`
                        );
                      }}
                    >
                      -
                    </button>

                  </div>

                  {/* Item Total */}
                  <div className="cart-item-total">

                    <strong>
                      ₹{item.price * qty}
                    </strong>

                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => {
                      dispatch(removeFromCart(item));
                      setShowQR(false);

                      toast.error(
                        `${item.name} removed from cart successfully!`
                      );
                    }}
                  >
                    Remove
                  </button>

                </div>

              );

            })}

          </div>

          {/* Cart Footer */}
          <div className="cart-footer">

            <h3>Total Cost: ₹{totalCost}</h3>

            <button
              className="order-btn"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>

          </div>

          {/* QR Code - Visible Only After Place Order */}
          {showQR && (

            <div className="payment-section">

              <h2>Complete Your Payment</h2>

              <p>
                Scan the QR code using any UPI payment application.
              </p>

              <div className="qr-box">

                <QRCode
                  value={`upi://pay?pa=9010929510@ybl&pn=LahariStore&am=${totalCost.toFixed(2)}&cu=INR`}
                  size={200}
                />

              </div>

              <h3>
                Pay Amount: ₹{totalCost.toFixed(2)}
              </h3>

              <p className="payment-note">
                Scan and pay using Google Pay, PhonePe or Paytm.
              </p>

            </div>

          )}

        </>

      )}

    </div>
  );
}

export default Cart;
