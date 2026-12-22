// Import React to create React components.
import React from "react";

// Import CSS file for styling the NonVeg component.
import "./NonVeg.css";

// Import useDispatch hook from React Redux.
// It is used to send actions to the Redux store.
import { useDispatch } from "react-redux";

// Import addToCart action from CartSlice.
// This action is used to add selected food items to the cart.
import { addToCart } from "./CartSlice";

// Import CSS file for styling toast notifications.
import "react-toastify/dist/ReactToastify.css";

// Import ToastContainer and toast.
// ToastContainer displays notification messages.
// toast is used to show success or error messages.
import { ToastContainer, toast } from "react-toastify";


// getImageUrl function:
// This function receives an image value as an argument.
//
// If the image value already contains a complete URL (starts with http),
// it returns the same URL.
//
// Otherwise, it adds the Unsplash website URL before the image ID
// and creates a complete image URL.
//
// This allows us to use both complete image URLs and Unsplash image IDs.
const getImageUrl = (img) =>
  img.startsWith("http") ? img : `https://images.unsplash.com/${img}?w=600`;


// dishes array:
// Stores all the non-vegetarian food items.
//
// Each food item is stored as an array containing:
// 1. Food name.
// 2. Food price.
// 3. Food description.
// 4. Food image URL or Unsplash image ID.
//
// These details are used to dynamically display food cards.
const dishes = [
  ["Chicken Biryani", 250, "Authentic dum biryani with aromatic spices.", "photo-1563379091339-03b21ab4a4f8"],
  ["Butter Chicken", 280, "Creamy tomato gravy with tender chicken.", "photo-1603894584373-5ac82b2ae398"],
  ["Chicken Tikka", 220, "Smoky grilled chicken with Indian spices.", "photo-1599487488170-d11ec9c172f0"],
  ["Mutton Biryani", 320, "Rich and flavorful traditional mutton biryani.", "photo-1589302168068-964664d93dc0"],
  ["Chicken 65", 190, "Spicy and crispy South Indian chicken.", "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/chicken-65-restaurant-style.jpg"],
  ["Fish Fry", 230, "Crispy fried fish with coastal spices.", "photo-1580476262798-bddd9f4b7369"],
  ["Prawn Masala", 290, "Juicy prawns cooked in spicy masala.", "photo-1559847844-5315695dadae"],
  ["Chicken Lollipop", 210, "Crispy chicken wings with spicy coating.", "photo-1626082927389-6cd097cdc6ec"],
  ["Egg Biryani", 170, "Fragrant rice served with boiled eggs.", "photo-1633945274405-b6c8069047b0"],
  ["Mutton Curry", 310, "Traditional slow-cooked mutton curry.", "photo-1545247181-516773cae754"],
  ["Chicken Fried Rice", 180, "Wok tossed rice with chicken and vegetables.", "photo-1603133872878-684f208fb84b"],
  ["Chicken Noodles", 170, "Delicious noodles with chicken and sauces.", "photo-1569718212165-3a8278d5f624"],
  ["Tandoori Chicken", 290, "Classic smoky tandoori chicken.", "photo-1610057099443-fde8c4d50f91"],
  ["Fish Curry", 240, "Coastal style fish curry with spices.", "photo-1626509653291-18d9a934b9db"],
  ["Chicken Shawarma", 160, "Juicy chicken wrapped in soft bread.", "photo-1529006557810-274b9b2fc783"],
  ["Keema Paratha", 180, "Stuffed paratha with spiced minced meat.", "photo-1565557623262-b51c2513a641"],
  ["Chicken Kebab", 220, "Tender chicken kebabs with herbs.", "photo-1555939594-58d7cb561ad1"],
  ["Egg Curry", 140, "Boiled eggs in delicious spicy gravy.", "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/egg-curry-recipe.jpg"],
  ["Prawn Biryani", 300, "Flavorful biryani with fresh prawns.", "photo-1631515243349-e0cb75fb8d3a"],
  ["Chicken Burger", 190, "Crispy chicken patty with fresh toppings.", "photo-1606755962773-d324e0a13086"],
  ["Mutton Seekh Kebab", 270, "Juicy minced mutton with aromatic spices.", "photo-1544025162-d76694265947"],
  ["Chilli Chicken", 200, "Indo-Chinese chicken tossed in spicy sauce.", "https://www.indianhealthyrecipes.com/wp-content/uploads/2018/07/chilli-chicken-recipe-500x500.jpg"],
  ["Chicken Pizza", 280, "Cheesy pizza loaded with chicken.", "photo-1513104890138-7c749659a591"],
  ["Fish Biryani", 260, "Aromatic rice with flavorful fish.", "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/12/fish-biryani-recipe.jpg"],
  ["Chicken Korma", 250, "Rich chicken curry with creamy spices.", "photo-1585937421612-70a008356fbe"]
];


// NonVeg component:
// This is the main component of the Non-Vegetarian food page.
// It displays food items and allows users to add them to the cart.
function NonVeg() {

  // useDispatch hook:
  // Provides the dispatch function from Redux.
  // We use dispatch to send the addToCart action to the Redux store.
  const dispatch = useDispatch();


  // handleAdd function:
  // This function runs when the user clicks the Add to Cart button.
  //
  // Parameters:
  // index       - Position of the food item in the dishes array.
  // name        - Name of the selected food item.
  // price       - Price of the selected food item.
  // description - Description of the selected food item.
  // image       - Image URL or Unsplash image ID of the food item.
  const handleAdd = (index, name, price, description, image) => {

    // Create a new object containing the selected food item details.
    const dishItem = {

      // Create a unique ID for the non-vegetarian food item.
      // index + 1 is used because array indexing starts from 0.
      // Example: nonveg-1, nonveg-2, nonveg-3.
      id: `nonveg-${index + 1}`,

      // Store the food name.
      name,

      // Store the food price.
      price,

      // Store the food description using the desc property.
      desc: description,

      // Convert the image ID into a complete image URL if required.
      image: getImageUrl(image)
    };


    // dispatch():
    // Sends the addToCart action to the Redux store.
    // The dishItem object is passed as the action payload.
    // Redux updates the cart state with the selected food item.
    dispatch(addToCart(dishItem));


    // toast.success():
    // Displays a success notification when the food item is added.
    // The selected food item's name is displayed in the message.
    toast.success(`${name} added to cart!`);
  };


  // JSX:
  // Defines the structure and content displayed on the browser screen.
  return (
    <>

      {/* ToastContainer:
          Provides the area where toast notifications appear.
          position="top-right" displays notifications in the top-right corner.
          autoClose={2000} automatically closes the message after 2 seconds. */}
      <ToastContainer position="top-right" autoClose={2000} />


      {/* Main wrapper:
          Contains the complete Non-Vegetarian page. */}
      <div className="nonveg-page">


        {/* Hero Section:
            Displays the main heading, description, menu button and banner image. */}
        <section className="nv-hero">


          {/* Left side of the hero section:
              Contains the label, heading, description and Explore Menu button. */}
          <div>

            {/* Small label to highlight the non-vegetarian food section. */}
            <span className="nv-label">🔥 TASTE THE MAGIC</span>

            {/* Main heading of the Non-Veg page. */}
            <h1>Non-Veg <span>Specials!</span></h1>

            {/* Short description about the available food items. */}
            <p>
              Delicious biryanis, juicy kebabs, spicy curries
              and more. Find your next favorite meal!
            </p>


            {/* Explore Menu Button:
                Clicking this anchor link moves the user to the menu section.
                href="#nonveg-menu" refers to the ID of the menu section. */}
            <a href="#nonveg-menu" className="nv-btn">
              Explore Menu ↓
            </a>

          </div>


          {/* Right side of the hero section:
              Displays the main non-vegetarian food banner image. */}
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"
            alt="Delicious food"
          />

        </section>


        {/* Non-Veg Menu Section:
            Contains all the non-vegetarian food cards.
            id="nonveg-menu" is used by the Explore Menu anchor link. */}
        <main className="nv-menu" id="nonveg-menu">


          {/* Food Grid:
              Displays all food items in a grid layout. */}
          <div className="nv-grid">


            {/* map() method:
                Loops through the dishes array.
                
                Each array item contains:
                name, price, description and image.

                Array destructuring is used to extract these values.

                index stores the current item's position in the array.

                For every food item, one article/card is created. */}
            {dishes.map(([name, price, description, image], index) => (


              // article:
              // Represents one individual non-vegetarian food card.
              //
              // key={name} provides a unique key for React
              // to identify each food card in the list.
              <article className="nv-card" key={name}>


                {/* Image Section:
                    Displays the food image and non-vegetarian label. */}
                <div className="nv-image">


                  {/* Display the food image.
                      getImageUrl() converts an image ID into a complete URL
                      whenever required.
                      
                      alt={name} provides alternative text for the image.
                      loading="lazy" loads images when they are needed,
                      which can improve initial page loading performance. */}
                  <img
                    src={getImageUrl(image)}
                    alt={name}
                    loading="lazy"
                  />


                  {/* Label indicating that the food item is non-vegetarian. */}
                  <span>🔴 NON-VEG</span>

                </div>


                {/* Food Information Section:
                    Displays the food name, description, price and cart button. */}
                <div className="nv-info">


                  {/* Food Name Section:
                      Displays the current food item's name. */}
                  <div className="nv-name">

                    {/* Display the food name dynamically using the name variable. */}
                    <h3>{name}</h3>

                  </div>


                  {/* Display the description of the current food item. */}
                  <p>{description}</p>


                  {/* Bottom Section:
                      Contains the food price and Add to Cart button. */}
                  <div className="nv-bottom">


                    {/* Display the food price with the Indian Rupee symbol. */}
                    <strong>₹{price}</strong>


                    {/* Add to Cart Button:
                        onClick runs the handleAdd function when clicked.

                        The current food item's details are passed as arguments:
                        index, name, price, description and image.

                        handleAdd creates the food object,
                        dispatches the Redux action and displays a toast message. */}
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
            Displays website name, tagline and copyright information. */}
        <footer className="nv-footer">

          {/* Website branding. */}
          <h2>Yumm<span>!!</span></h2>

          {/* Website tagline. */}
          <p>Good food. Great mood. Delivered.</p>

          {/* Copyright information. */}
          <p>© 2026 Yumm!! All rights reserved.</p>

        </footer>

      </div>
    </>
  );
}


// Export NonVeg component.
// This allows App.js or another component to import and display this page.
export default NonVeg;
