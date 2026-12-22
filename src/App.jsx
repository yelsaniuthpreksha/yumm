// Import React to create and use React components.
import React from "react";

// Import BrowserRouter, NavLink, Route and Routes from React Router DOM.
//
// BrowserRouter - Enables routing in the React application.
// NavLink      - Creates navigation links between different pages.
// Route        - Defines which component should display for a particular URL.
// Routes       - Groups all the Route components.
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";

// Import useSelector hook from React Redux.
// It is used to access data from the Redux store.
import { useSelector } from "react-redux";

// Import CSS file for styling the App component.
import "./App.css";


// Import all the page components used in the application.
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Korean from "./Korean";
import AboutUs from "./AboutUs";
import Cart from "./Cart";
import SignUp from "./SignUp";
import Login from "./Login";


// Main App component.
// This is the root component of the application.
// It manages navigation, cart information and user login/logout.
function App() {

  // useSelector hook:
  // Used to access the Redux store and get the cart data.
  //
  // globalState represents the complete Redux state.
  // globalState.cart accesses the cart data from the Redux store.
  //
  // If the cart data is undefined or null, an empty array is used.
  let cartItems = useSelector((globalState) => globalState.cart) || [];


  // localStorage:
  // Used to store data in the browser even after refreshing the page.
  //
  // getItem() retrieves the logged-in user's information.
  // JSON.parse() converts the stored JSON string into a JavaScript object.
  //
  // If no user is logged in, user will be null.
  let user = JSON.parse(localStorage.getItem("loggedInUser"));


  // logoutLogics function:
  // This function is executed when the user clicks the Logout button.
  let logoutLogics = () => {

    // Remove the logged-in user's information from localStorage.
    // After removing this data, the user will no longer be treated as logged in.
    localStorage.removeItem("loggedInUser");

    // Refresh the browser page.
    // This reloads the application and updates the navbar based on login status.
    window.location.reload();
  }


  // JSX:
  // Defines the structure and content displayed on the browser screen.
  return (

    // BrowserRouter:
    // Wraps the application and enables client-side navigation.
    // It allows users to move between pages without manually loading new HTML pages.
    <BrowserRouter>

      {/* Navigation Bar:
          Displays the website logo, page links, login/logout option and cart. */}
      <nav className="navbar">


        {/* Brand Logo / Name:
            Clicking the logo navigates the user to the Home page.
            to="/" represents the home page URL. */}
        <NavLink to="/" className="nav-brand">
          Yumm<span>!!</span>
        </NavLink>


        {/* Menu Bar Buttons:
            Contains navigation links to different sections of the website. */}
        <div className="nav-links">


          {/* NavLink:
              Navigates to the Home component when clicked. */}
          <NavLink to="/" className="nav-btn">Home</NavLink>


          {/* Navigates to the Vegetarian food page. */}
          <NavLink to="/veg" className="nav-btn">Veg</NavLink>


          {/* Navigates to the Non-Vegetarian food page. */}
          <NavLink to="/nonveg" className="nav-btn">Non-Veg</NavLink>


          {/* Navigates to the Korean food page. */}
          <NavLink to="/korean" className="nav-btn">Korean</NavLink>


          {/* Navigates to the About Us page. */}
          <NavLink to="/aboutus" className="nav-btn">About Us</NavLink>


          {/* Conditional Rendering:
              Checks whether a user is logged in or not.
              
              If user exists:
              Display a welcome message and Logout button.
              
              If user does not exist:
              Display the Login link. */}
          {user ? (

              // This block executes when user is logged in.
              <>
                
                {/* Display a welcome message.
                    user.email accesses the logged-in user's email.
                    substring() extracts the text before the @ symbol.
                    For example: john@gmail.com displays Welcome john. */}
                <span>Welcome {user.email.substring(0, user.email.indexOf("@"))}</span>


                {/* Logout Button:
                    Calls logoutLogics() when the user clicks Logout.
                    This removes login information and refreshes the page. */}
		            <button onClick={logoutLogics}>Logout</button>

               </>

            ) : (

            // This block executes when no user is logged in.
            // Display a Login link in the navigation bar.
            <NavLink to="/login" className="nav-link">
              <span>Login</span>
            </NavLink>

            )}

        </div>


        {/* Cart Button:
            Navigates the user to the Cart page.
            
            cartItems.length:
            Returns the total number of items stored in the cart array.
            The number is displayed beside the Cart text. */}
        <NavLink to="/cart" className="nav-btn nav-cart-btn">
          Cart ({cartItems.length})
        </NavLink>

      </nav>


      {/* Routes:
          Defines all the application routes.
          Based on the current URL, React Router displays the matching component.
          
          Example:
          If the URL is /veg, the Veg component will be displayed.
          If the URL is /cart, the Cart component will be displayed. */}
      <Routes>


        {/* Home Route:
            When the URL is "/", display the Home component. */}
        <Route path="/" element={<Home />} />


        {/* Veg Route:
            When the URL is "/veg", display the Veg component. */}
        <Route path="/veg" element={<Veg />} />


        {/* Non-Veg Route:
            When the URL is "/nonveg", display the NonVeg component. */}
        <Route path="/nonveg" element={<NonVeg />} />


        {/* Korean Route:
            When the URL is "/korean", display the Korean component. */}
        <Route path="/korean" element={<Korean />} />


        {/* About Us Route:
            When the URL is "/aboutus", display the AboutUs component. */}
        <Route path="/aboutus" element={<AboutUs />} />


        {/* Cart Route:
            When the URL is "/cart", display the Cart component.
            
            Props:
            cartItems={cartItems.length} passes the total number of cart items
            from the App component to the Cart component.
            
            The Cart component can access this value using props. */}
        <Route path="/cart" element={<Cart cartItems={cartItems.length} />} />


        {/* SignUp Route:
            When the URL is "/signup", display the SignUp component. */}
        <Route path="/signup" element={<SignUp />} />


        {/* Login Route:
            When the URL is "/login", display the Login component. */}
        <Route path="/login" element={<Login />} />

      </Routes>

    </BrowserRouter>
  );
}


// Export App component.
// This allows the main entry file (usually main.jsx or index.js)
// to import App and render the entire application.
export default App;
