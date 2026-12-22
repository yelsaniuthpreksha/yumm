// Import React to create the Korean component.
import React from "react";

// Import CSS file for styling the Korean page.
import "./Korean.css";

// useDispatch hook is used to send actions to the Redux store.
import { useDispatch } from "react-redux";

// Import addToCart action to add food items to the cart.
import { addToCart } from "./CartSlice";

// Import Toastify CSS for notification styling.
import "react-toastify/dist/ReactToastify.css";

// ToastContainer displays notifications.
// toast is used to show success messages.
import { ToastContainer, toast } from "react-toastify";


// Store all Korean food items in an array.
// Each item contains food name, price, description and image ID.
const koreanDishes = [
  ["Korean Ramen", 190, "Hot and spicy Korean noodles.", "photo-1569718212165-3a8278d5f624"],
  ["Tteokbokki", 180, "Chewy rice cakes in spicy sauce.", "photo-1635363638580-c2809d049eee"],
  ["Kimchi Fried Rice", 170, "Korean fried rice with tangy kimchi.", "photo-1596560548464-f010549b84d7"],
  ["Korean Fried Chicken", 290, "Crispy chicken with Korean glaze.", "photo-1626082927389-6cd097cdc6ec"],
  ["Bibimbap", 230, "Rice bowl with vegetables and sauce.", "photo-1553163147-622ab57be1c7"],
  ["Korean Corn Dog", 150, "Crispy Korean street food favorite.", "photo-1619740455993-9e612b1af08a"],
  ["Jajangmyeon", 220, "Noodles with rich black bean sauce.", "photo-1585032226651-759b368d7246"],
  ["Korean Gimbap", 160, "Seaweed rice rolls with tasty fillings.", "photo-1579871494447-9811cf80d66c"],
  ["Bulgogi", 320, "Korean-style marinated grilled beef.", "photo-1544025162-d76694265947"],
  ["Japchae", 210, "Glass noodles with vegetables.", "photo-1617093727343-374698b1b08d"],
  ["Kimchi Soup", 190, "Warm Korean soup with kimchi.", "photo-1547592180-85f173990554"],
  ["Korean Pancake", 160, "Savory crispy vegetable pancake.", "photo-1567620905732-2d1ec7ab7445"],
  ["Korean BBQ Chicken", 280, "Grilled chicken with Korean BBQ sauce.", "photo-1532550907401-a500c9a57435"],
  ["Cheese Ramen", 210, "Creamy ramen with melted cheese.", "photo-1612929633738-8fe44f7ec841"],
  ["Korean Dumplings", 170, "Delicious steamed vegetable dumplings.", "photo-1541696432-82c6da8ce7bf"],
  ["Korean Tofu Bowl", 200, "Tofu and vegetables with Korean sauce.", "photo-1546069901-ba9599a7e63c"],
  ["Hotteok", 120, "Sweet Korean pancakes with filling.", "photo-1562376552-0d160a2f238d"],
  ["Korean Fish Cake", 140, "Popular Korean street food snack.", "photo-1580651315530-69c8e0026377"],
  ["Korean Glass Noodles", 190, "Stir-fried noodles with fresh vegetables.", "photo-1552611052-33e04de081de"],
  ["Korean Spicy Rice Bowl", 220, "Flavorful rice bowl with spicy sauce.", "photo-1512058564366-18510be2db19"],
  ["Korean Chicken Wings", 250, "Crispy wings with sweet spicy glaze.", "photo-1527477396000-e27163b481c2"],
  ["Mandu", 180, "Traditional Korean-style dumplings.", "photo-1496116218417-1a781b1c416c"],
  ["Korean Vegetable Bowl", 180, "Fresh veggies with Korean seasoning.", "photo-1512621776951-a57141f2eefd"],
  ["Korean Spicy Noodles", 200, "Fiery noodles for spice lovers.", "photo-1555126634-323283e090fa"],
  ["Korean Mochi Dessert", 130, "Soft and sweet Korean rice cakes.", "photo-1563805042-7684c019e1cb"]
];


// Main Korean component.
// This component displays Korean food items and allows users to add them to the cart.
function Korean() {

  // useDispatch hook connects this component to the Redux store.
  // It allows us to dispatch actions such as adding food to the cart.
  const dispatch = useDispatch();


  // handleAdd function is called when the user clicks the Add to Cart button.
  // It receives the selected food item's details as arguments.
  const handleAdd = (index, name, price, description, image) => {

    // Create an object containing the selected food item details.
    // This object will be stored in the Redux cart.
    const dishItem = {

      // Create a unique ID for each Korean food item.
      id: `korean-${index + 1}`,

      name,
      price,

      // Store the food description using the desc property.
      desc: description,

      // Convert the image ID into a complete Unsplash image URL.
      image: `https://images.unsplash.com/${image}?w=600`
    };

    // dispatch() sends the addToCart action to the Redux store.
    // The cart reducer handles adding the selected food item.
    dispatch(addToCart(dishItem));

    // Display a success notification after adding the food item.
    toast.success(`${name} added to cart!`);
  };


  // return displays the Korean page UI using JSX.
  return (
    <>

      {/* ToastContainer displays success notifications on the screen.
          position defines where the notification appears.
          autoClose closes the notification after 2000 milliseconds. */}
      <ToastContainer position="top-right" autoClose={2000} />


      {/* Main wrapper for the complete Korean page. */}
      <div className="korean-page">


        {/* Hero Section:
            Displays the Korean food heading, description and banner image. */}
        <section className="kr-hero">

          <div>

            {/* Small label for the Korean food section. */}
            <span className="kr-label">🇰🇷 KOREAN FOOD FEST</span>

            {/* Main heading of the Korean page. */}
            <h1>Taste the <span>Korean Wave!</span></h1>

            {/* Short description about Korean food items. */}
            <p>
              Explore trending Korean street food, spicy noodles,
              delicious rice bowls and amazing flavors.
            </p>

            {/* Clicking this link scrolls the page to the Korean menu section. */}
            <a href="#korean-menu" className="kr-btn">
              Explore Korean Menu ↓
            </a>

          </div>


          {/* Display the main Korean food banner image. */}
          <img
            src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900"
            alt="Korean noodles"
          />

        </section>


        {/* Korean Menu Section:
            Displays all available Korean food items.
            id is used by the Explore Korean Menu link for scrolling. */}
        <main className="kr-menu" id="korean-menu">


          {/* kr-grid arranges all food cards in a grid layout. */}
          <div className="kr-grid">


            {/* map() loops through the koreanDishes array.
                Each food item is displayed as a separate card.

                Array values are extracted using destructuring:
                name, price, description and image.

                index represents the current item's position in the array. */}
            {koreanDishes.map(([name, price, description, image], index) => (

              // article represents one Korean food card.
              // key={name} helps React identify each card uniquely.
              <article className="kr-card" key={name}>


                {/* Display the food image. */}
                <div className="kr-image">

                  <img
                    // Create the complete image URL using the image ID.
                    src={`https://images.unsplash.com/${image}?w=600`}

                    // Display food name as alternative image text.
                    alt={name}

                    // Load images only when they are needed.
                    loading="lazy"
                  />

                </div>


                {/* Food information section. */}
                <div className="kr-info">


                  {/* Display the food name. */}
                  <div className="kr-name">
                    <h3>{name}</h3>
                  </div>


                  {/* Display the food description. */}
                  <p>{description}</p>


                  {/* Price and Add to Cart button section. */}
                  <div className="kr-bottom">

                    {/* Display the food price in Indian Rupees. */}
                    <strong>₹{price}</strong>


                    {/* Add to Cart button.
                        When clicked, handleAdd() receives the selected
                        food item's details and adds it to the Redux cart. */}
                    <button
                      onClick={() =>
                        handleAdd(index, name, price, description, image)
                      }
                    >
                      Add to Cart
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </main>


        {/* Footer Section:
            Displays the application name and copyright information. */}
        <footer className="kr-footer">

          <h2>Yumm<span>!!</span></h2>

          <p>Good food. Great mood. Delivered.</p>

          <p>© 2026 Yumm!! All rights reserved.</p>

        </footer>

      </div>

    </>
  );
}


// Export Korean component so it can be imported and used in App.js.
export default Korean;
