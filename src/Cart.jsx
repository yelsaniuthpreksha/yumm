
// Import React and useState hook.
// useState is used to manage QR code visibility.
import React, { useState } from "react";

// Import useSelector and useDispatch from React Redux.
// useSelector is used to access data from the Redux store.
// useDispatch is used to send actions to Redux reducers.
import { useSelector, useDispatch } from "react-redux";

// Import CSS file for Cart page styling.
import "./Cart.css";

// Import toast and ToastContainer from react-toastify.
// toast displays success and error messages.
// ToastContainer displays those messages on the screen.
import { toast, ToastContainer } from "react-toastify";

// Import cart actions from CartSlice.
// These actions are used to update cart items.
import {
  clearCart,
  decreaseQty,
  incrementCart,
  removeFromCart,
} from "./CartSlice";

// Import QRCode component.
// It is used to generate a QR code for UPI payment.
import { QRCode } from "react-qr-code";

// Import Toastify CSS for notification styling.
import "react-toastify/dist/ReactToastify.css";

import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

// Cart component:
// This component displays cart items, quantities, total price
// and QR code payment details.
function Cart() {

  // useDispatch hook:
  // Creates a dispatch function.
  // We use dispatch() to send cart actions to Redux.
  const dispatch = useDispatch();

  // useState hook:
  // showQR stores whether the payment QR code should be displayed.
  // Initially false means the QR code is hidden.
  // setShowQR is used to change QR code visibility.
  const [showQR, setShowQR] = useState(false);

  // useSelector hook:
  // Accesses the cart data from the Redux store.
  // state represents the complete Redux store.
  // state.cart accesses the cart reducer data.
  // If state.cart.items exists, it is used.
  // Otherwise, state.cart is used.
  // If no cart data exists, an empty array is returned.
  const cartItems = useSelector(
    (state) => state.cart.items || state.cart || []
  );

  // reduce() method:
  // Calculates the total price of all cart items.
  // sum stores the running total.
  // item represents each food item.
  // price is multiplied by quantity to calculate item cost.
  // If quantity is missing, 1 is considered as the default quantity.
  const totalCost = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  // handlePlaceOrder function:
  // Executes when the user clicks the Place Order button.
  const handlePlaceOrder = () => {

    // Check whether the cart is empty.
    if (cartItems.length === 0) {

      // Display an error message if the cart is empty.
      toast.error("Your cart is empty!");

      // Stop the function execution.
      return;
    }

    // Make the QR code visible after clicking Place Order.
    setShowQR(true);

    // Display a success notification.
    toast.success("Order initiated! Scan QR code to pay.");
  };

  // handleClearCart function:
  // Executes when the user clicks the Clear Cart button.
  const handleClearCart = () => {

    // Dispatch clearCart action to Redux.
    // This removes all food items from the cart.
    dispatch(clearCart());

    // Hide the QR code after clearing the cart.
    setShowQR(false);

    // Display an error notification.
    toast.error("All products removed from cart successfully!");
  };

  const shippingCharge = totalCost * 0.05;
  const tax = totalCost * 0.15;
  const handlingCharge = 20;

  const [customerEmail, setCustomerEmail] = useState("");

  // handleCheckout function:
  // Executes when the user clicks Checkout & Send Email.
  const handleCheckout = () => {

    // Check whether the cart is empty.
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    // Check whether the customer email is entered.
    if (!customerEmail.trim()) {
      toast.error("Please enter your email address!");
      return;
    }

    // Generate a random order ID for every checkout.
    const templateParams = {
      order_id: `ORDER${Math.floor(Math.random() * 900000 + 100000)}`,

      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * (item.quantity || 1)).toFixed(2),
        units: item.quantity || 1,
      })),

      cost: {
        shipping: shippingCharge.toFixed(2),
        tax: tax.toFixed(2),
        handling: handlingCharge.toFixed(2),
        total: totalCost.toFixed(2),
      },

      email: customerEmail,
    };

    // Send order confirmation email using EmailJS.
    emailjs
      .send(
        "service_z9f4p9m",
        "template_mshaw7n",
        templateParams,
        "cFc9_YtnQMu0zF2JW"
      )

      // Execute when the email is successfully sent.
      .then(() => {

        // Display successful order confirmation.
        Swal.fire({
          icon: "success",

          title: "✅ Order Placed!",

          text: `Your order has been placed successfully.\nOrder ID: ${templateParams.order_id}`,

          showConfirmButton: true,
          confirmButtonText: "Track Order",
          confirmButtonColor: "#2563eb",

          showCancelButton: true,
          cancelButtonText: "Close",
          cancelButtonColor: "#ef4444",

          timer: 3000,
          timerProgressBar: true,

        }).then((result) => {

          // Display confetti when the user clicks Track Order.
          if (result.isConfirmed) {
            confetti({
              particleCount: 300,
              spread: 120,
            });
          }

        });

      })

      // Execute when email sending fails.
      .catch((error) => {
        console.error("Email sending failed:", error);

        Swal.fire({
          icon: "error",
          title: "Email Sending Failed!",
          text: "Unable to send order confirmation. Please try again.",
        });
      });
  };

  // JSX:
  // Defines the structure and content displayed on the Cart page.
  return (

    // Main container for the complete Cart page.
    <div className="cart-container">

      {/* Display the total amount of all cart items. */}
      <h1>The Total Amount: ₹{totalCost}</h1>

      {/* Display the number of food items in the cart. */}
      <h2>Your Cart ({cartItems.length} items)</h2>

      {/* ToastContainer:
          Displays success and error notification messages.
          autoClose={5000} means notifications disappear after 5 seconds. */}
      <ToastContainer position="top-right" autoClose={5000} />

      {/* Conditional Rendering:
          If cartItems.length is 0, display the empty cart message.
          Otherwise, display the cart items and payment section. */}
      {cartItems.length === 0 ? (

        // Display this message when the cart is empty.
        <p className="empty-msg">
          Your cart and stomach both are empty. Explore the menu!
        </p>

      ) : (

        // Fragment groups multiple JSX elements without adding an extra div.
        <>

          {/* Clear Cart Button:
              Calls handleClearCart when the user clicks the button.
              Removes all items from the cart. */}
          <button onClick={handleClearCart}>
            Clear Cart
          </button>

          {/* Cart Items Section:
              Displays all food items added to the cart. */}
          <div className="cart-list">

            {/* map() method:
                Loops through the cartItems array.
                item represents the current food item.
                Creates one cart card for each item. */}
            {cartItems.map((item) => {

              // Store the quantity of the current food item.
              // If quantity is not available, use 1 as the default value.
              const qty = item.quantity || 1;

              // Return the JSX for each cart item.
              return (

                // Individual cart item container.
                // key={item.id} gives each cart item a unique React key.
                <div className="cart-item" key={item.id}>

                  {/* Dish Image:
                      Displays the image of the selected food item. */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-img"
                  />

                  {/* Dish Details:
                      Displays the food item name and price. */}
                  <div className="cart-details">

                    <h3>{item.name}</h3>

                    <p>Price: ₹{item.price}</p>

                  </div>

                  {/* Quantity Controls:
                      Allows the user to increase or decrease item quantity. */}
                  <div className="cart-qty">

                    {/* Increment Button:
                        Increases the selected item's quantity by 1. */}
                    <button
                      onClick={() => {

                        // Dispatch incrementCart action to Redux.
                        dispatch(incrementCart(item));

                        // Hide QR code because cart details have changed.
                        setShowQR(false);

                        // Display a success notification.
                        toast.success(
                          `${item.name} quantity increased`
                        );
                      }}
                    >
                      +
                    </button>

                    {/* Display the current quantity of the food item. */}
                    <span>{qty}</span>

                    {/* Decrement Button:
                        Decreases the selected item's quantity by 1. */}
                    <button
                      onClick={() => {

                        // Dispatch decreaseQty action to Redux.
                        dispatch(decreaseQty(item));

                        // Hide QR code because cart details have changed.
                        setShowQR(false);

                        // Display an error notification.
                        toast.error(
                          `${item.name} quantity decreased`
                        );
                      }}
                    >
                      -
                    </button>

                  </div>

                  {/* Item Total:
                      Calculates and displays the total price
                      of the current item based on its quantity. */}
                  <div className="cart-item-total">

                    <strong>
                      ₹{item.price * qty}
                    </strong>

                  </div>

                  {/* Remove Button:
                      Removes the selected food item completely from the cart. */}
                  <button
                    onClick={() => {

                      // Dispatch removeFromCart action to Redux.
                      dispatch(removeFromCart(item));

                      // Hide QR code after removing an item.
                      setShowQR(false);

                      // Display a notification.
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

          {/* Cart Footer:
              Displays the final total amount and Place Order button. */}
          <div className="cart-footer">

            {/* Display the total cost of all food items. */}
            <h3>Total Cost: ₹{totalCost}</h3>

            {/* Place Order Button:
                Calls handlePlaceOrder when clicked.
                It makes the payment QR code visible. */}
            <button
              className="order-btn"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>

          </div>

          {/* QR Code Section:
              Conditional rendering using showQR.
              The payment section appears only when showQR is true. */}
          {showQR && (

            <div className="payment-section">

              {/* Payment section heading. */}
              <h2>Complete Your Payment</h2>

              {/* Instructions for the user to scan the QR code. */}
              <p>
                Scan the QR code using any UPI payment application.
              </p>

              {/* QR Code Container:
                  Displays the generated UPI payment QR code. */}
              <div className="qr-box">

                {/* QRCode component:
                    Generates a QR code using the provided UPI payment URL.

                    pa = UPI ID of the receiver.
                    pn = Receiver name.
                    am = Total payment amount.
                    cu = Currency (INR).

                    size={200} sets the QR code dimensions to 200 pixels. */}
                <QRCode
                  value={`upi://pay?pa=8639119510@ybl&pn=Uthpreksha&am=${totalCost.toFixed(2)}&cu=INR`}
                  size={200}
                />

              </div>

              {/* Display the final payment amount.
                  toFixed(2) formats the amount to two decimal places. */}
              <h3>
                Pay Amount: ₹{totalCost.toFixed(2)}
              </h3>

              {/* Display payment application instructions. */}
              <p className="payment-note">
                Scan and pay using Google Pay, PhonePe or Paytm.
              </p>

            </div>

          )}

        </>

      )}

      {/* Customer Email Input */}
      <div>
        <label>
          📧 Enter your Gmail to receive order confirmation
        </label>

        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>

      {/* Checkout Button */}
      <button onClick={handleCheckout}>
        ✅ Checkout & Send Email
      </button>

    </div>

  );
}

// Export Cart component.
// This allows App.js to import and display the Cart page.
export default Cart;
