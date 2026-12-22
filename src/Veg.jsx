// Import React and useState hook from React.
// useState is used to store and update component data.
import React, { useState } from 'react';

// Import Link for navigation between pages using React Router.
import { Link } from 'react-router-dom';

// Import useDispatch hook to send actions to the Redux store.
import { useDispatch } from 'react-redux';

// Import ToastContainer and toast to display success messages.
import { ToastContainer, toast } from 'react-toastify';

// Import CSS file for toast notifications.
import 'react-toastify/dist/ReactToastify.css';

// Import addToCart action from CartSlice.
// This action is used to add selected food items to the Redux cart.
import { addToCart } from './CartSlice';

// Import CSS file for styling the Veg component.
import './Veg.css';


// Store all vegetarian food items in an array.
// Each object represents one food item with its details.
const vegItems = [
  { id: 1, name: 'Paneer Butter Masala', price: 249,  time: '25-30 mins', offer: 'BESTSELLER', category: 'Paneer', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80', desc: 'Creamy cottage cheese cubes simmered in rich tomato-cashew gravy.' },
  { id: 2, name: 'Hyderabadi Veg Biryani', price: 199,time: '30-35 mins', offer: 'FREE RAITA', category: 'Biryani', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80', desc: 'Fragrant saffron basmati rice layered with spiced garden vegetables.' },
  { id: 3, name: 'Crispy Masala Dosa', price: 129, time: '15-20 mins', offer: '20% OFF', category: 'South Indian', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80', desc: 'Golden fermented crepe stuffed with spiced potato masala, sambar & chutneys.' },
  { id: 4, name: 'Palak Paneer', price: 229,  time: '25-30 mins', offer: 'CHEF SPECIAL', category: 'Paneer', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80', desc: 'Soft paneer cubes folded into velvety, mildly spiced fresh spinach puree.' },
  { id: 5, name: 'Punjabi Chole Bhature', price: 159,  time: '20-25 mins', offer: 'POPULAR', category: 'Street Food', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80', desc: 'Tangy Amritsari chickpea curry served with two fluffy fried bhature.' },
  { id: 6, name: 'Classic Margherita Pizza', price: 279,time: '25-30 mins', offer: 'BUY 1 GET 1', category: 'Fast Food', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80', desc: 'Hand-stretched crust topped with San Marzano sauce, mozzarella & fresh basil.' },
  { id: 7, name: 'Wok Veg Fried Rice', price: 179,  time: '20-25 mins', offer: 'FLAT ₹30 OFF', category: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80', desc: 'Aromatic long-grain rice wok-tossed with crunchy carrots, beans & spring onions.' },
  { id: 8, name: 'Smoky Paneer Tikka', price: 259, time: '25-30 mins', offer: 'BESTSELLER', category: 'Paneer', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80', desc: 'Char-grilled marinated paneer cubes with bell peppers and mint chutney.' },
  { id: 9, name: 'Veg Hakka Noodles', price: 169, time: '20-25 mins', offer: '15% OFF', category: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80', desc: 'Street-style stir-fried noodles tossed with julienned veggies and soy-garlic.' },
  { id: 10, name: 'Dal Makhani', price: 199,time: '25-30 mins', offer: 'MUST TRY', category: 'North Indian', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80', desc: '24-hour slow-cooked black urad lentils finished with butter and fresh cream.' },
  { id: 11, name: 'Stuffed Aloo Paratha', price: 99, time: '15-20 mins', offer: 'COMBO DEAL', category: 'North Indian', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80', desc: 'Whole wheat tandoori flatbread stuffed with spiced potatoes, curd & pickle.' },
  { id: 12, name: 'Mushroom Masala', price: 219, time: '25-30 mins', offer: '20% OFF', category: 'North Indian', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80', desc: 'Tender button mushrooms simmered in a rich, roasted onion-tomato masala.' },
  { id: 13, name: 'Steamed Veg Momos', price: 119,  time: '15-20 mins', offer: 'HOT & SPICY', category: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', desc: '8 delicate dumplings stuffed with seasoned veggies, served with fiery red chutney.' },
  { id: 14, name: 'Mumbai Pav Bhaji', price: 149, time: '20-25 mins', offer: 'BESTSELLER', category: 'Street Food', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80', desc: 'Spiced mashed vegetable bhaji topped with butter and served with toasted pav.' },
  { id: 15, name: 'Royal Malai Kofta', price: 239,  time: '30-35 mins', offer: 'CHEF SPECIAL', category: 'North Indian', image: 'https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&w=600&q=80', desc: 'Melt-in-mouth paneer and potato dumplings in a silky cashew-saffron gravy.' },
  { id: 16, name: 'Crispy Veg Manchurian', price: 179, time: '20-25 mins', offer: '15% OFF', category: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=600&q=80', desc: 'Crispy mixed-veg dumplings glazed in a tangy ginger-garlic soy sauce.' },
  { id: 17, name: 'Kadai Paneer', price: 229,  time: '25-30 mins', offer: 'SPICY', category: 'Paneer', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80', desc: 'Paneer cubes and crunchy capsicum tossed in freshly ground coriander spices.' },
  { id: 18, name: 'Idli Sambar Platter', price: 89, time: '15-20 mins', offer: 'LIGHT MEAL', category: 'South Indian', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80', desc: '3 pillowy steamed rice cakes served with piping-hot lentil sambar & coconut chutney.' },
  { id: 19, name: 'Grilled Cheese Sandwich', price: 139,  time: '15-20 mins', offer: 'QUICK BITE', category: 'Fast Food', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', desc: 'Triple-layered golden toast loaded with melted cheddar, veggies & green chutney.' },
  { id: 20, name: 'Gobi Manchurian Dry', price: 159, time: '20-25 mins', offer: 'POPULAR', category: 'Indo-Chinese', image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80', desc: 'Batter-fried cauliflower florets tossed with garlic, chili & spring onions.' }
];

// Store the categories displayed in the quick category filter.
// Selecting a category displays only food items belonging to that category.
const quickCategories = ['All', 'Paneer', 'Biryani', 'South Indian', 'Indo-Chinese', 'Street Food'];


// Main Veg component.
// This component displays vegetarian food items and handles user interactions.
function Veg() {

  // useState hook:
  // Stores the text entered by the user in the search field.
  // Initially, the search field is empty.
  const [searchTerm, setSearchTerm] = useState('');

  // Stores the currently selected food category.
  // Initially, All is selected, so every food item can be displayed.
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Stores the ID of the food item that was recently added to the cart.
  // Initially, no item is selected.
  const [addedId, setAddedId] = useState(null);

  // useDispatch hook:
  // Provides the dispatch function to send Redux actions to the store.
  const dispatch = useDispatch();


  // handleSearch function:
  // Runs when the user submits the search form.
  // Prevents the browser from reloading the page.
  // Scrolls smoothly to the vegetarian menu section.
  const handleSearch = (e) => {
    e.preventDefault();

    // Get the menu section using its HTML ID.
    const menuSection = document.getElementById('veg-menu');

    // Check whether the menu section exists.
    if (menuSection) {

      // Smoothly scroll to the menu section.
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


  // handleAddToCart function:
  // Runs when the user clicks the Add to Cart button.
  // Receives the selected food item as an argument.
  const handleAddToCart = (item) => {

    // Dispatch the addToCart action to Redux.
    // The selected food item is passed to the Redux cart reducer.
    dispatch(addToCart(item));

    // Display a success notification after adding the item.
    toast.success(`${item.name} added to cart!`);

    // Store the selected item's ID.
    // This is used to temporarily change the button text.
    setAddedId(item.id);

    // setTimeout runs the callback after 900 milliseconds.
    // After that, addedId is reset to null.
    // The button returns to its original Add to Cart text.
    setTimeout(() => setAddedId(null), 900);
  };


  // Filter the food items based on search text and selected category.
  // filter() creates a new array containing only matching food items.
  const filteredItems = vegItems.filter((item) => {

    // Check whether the search text matches:
    // 1. Food item name.
    // 2. Food item description.
    // 3. Food item category.
    //
    // toLowerCase() makes the search case-insensitive.
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());

    // Check whether the selected category matches the food item's category.
    // If All is selected, every category is allowed.
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    // Return true only when both search and category conditions match.
    return matchesSearch && matchesCategory;
  });


  // JSX section:
  // Defines what is displayed on the browser screen.
  return (
    <>

      {/* ToastContainer:
          Provides the area where toast notification messages appear.
          position="top-right" displays messages in the top-right corner.
          autoClose="2000" closes notifications after 2 seconds. */}
      <ToastContainer position="top-right" autoClose={2000} />


      {/* Main wrapper for the entire vegetarian page. */}
      <div className="yumm-veg">

        {/* Hero Banner:
            Displays the main heading, description and menu navigation link. */}
        <section className="veg-hero">

          {/* Left side of the hero section containing text and button. */}
          <div className="veg-hero-text">

            {/* Small badge showing that the kitchen is purely vegetarian. */}
            <span className="veg-badge-pill">🌿 100% Pure Vegetarian Kitchens</span>

            {/* Main heading of the vegetarian page. */}
            <h1>
              Fresh & Wholesome <span className="brand-highlight">Veg</span> Feasts on{' '}
              <span className="brand-highlight">Yumm!!</span>
            </h1>

            {/* Short description about the vegetarian food menu. */}
            <p>
              From rich North Indian paneer gravies and fragrant dum biryanis to crispy South Indian
              dosas—prepared in dedicated pure-veg kitchens and delivered piping hot.
            </p>

            {/* Anchor link:
                Clicking this button moves the user to the vegetarian menu section. */}
            <a href="#veg-menu" className="veg-btn">
              Explore Menu ↓
            </a>

          </div>


          {/* Right side of the hero section containing the banner image. */}
          <div className="veg-hero-image">

            {/* Displays the main vegetarian food image. */}
            <img
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
              alt="Yumm Pure Veg Spread"
            />
          </div>
        </section>


        {/* Vegetarian Menu Section:
            All filtered vegetarian food items are displayed here.
            The ID is used by the Explore Menu link and handleSearch function. */}
        <section className="veg-section" id="veg-menu">


          {/* Conditional Rendering:
              Checks whether the filteredItems array is empty.
              If there are no matching items, the empty-state message is displayed.
              Otherwise, the food cards are displayed. */}
          {filteredItems.length === 0 ? (

            // Empty State:
            // Displayed when no food item matches the search or category.
            <div className="veg-empty-state">

              {/* Display the search text entered by the user. */}
              <h3>No veg dishes matched "{searchTerm}"</h3>

              {/* Suggest some search keywords to the user. */}
              <p>Try searching for Paneer, Dosa, Biryani, or clear your filter.</p>

              {/* Reset Filters Button:
                  Clears the search text and resets the selected category to All. */}
              <button
                type="button"
                className="veg-add-btn"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
              >
                Reset Filters
              </button>
            </div>

          ) : (

            // Food Grid:
            // Displays the food items when matching items are available.
            <div className="veg-grid">

              {/* map() method:
                  Loops through every item in filteredItems.
                  Creates one food card for each item.
                  item contains the details of the current food item.
                  key={item.id} helps React identify each card uniquely. */}
              {filteredItems.map((item) => (

                <div key={item.id} className="veg-card">

                  {/* Image Wrapper:
                      Displays the food image, vegetarian label and offer badge. */}
                  <div className="veg-img-wrapper">

                    {/* Display the image of the current food item. */}
                    <img src={item.image} alt={item.name} />

                    {/* Label showing that the food item is pure vegetarian. */}
                    <span className="veg-pure-tag">● PURE VEG</span>

                    {/* Display the offer associated with the food item. */}
                    <span className="veg-offer-badge">{item.offer}</span>
                  </div>


                  {/* Food Details Section:
                      Displays the name, rating, description, preparation time,
                      category, price and Add to Cart button. */}
                  <div className="veg-details">

                    {/* Header containing the food name and rating. */}
                    <div className="veg-header">

                      {/* Display the current food item's name. */}
                      <h3>{item.name}</h3>

                      {/* Display the current food item's rating. */}
                      <span className="veg-rating">★ {item.rating}</span>
                    </div>


                    {/* Display the food description. */}
                    <p className="veg-desc">{item.desc}</p>

                    {/* Display preparation time and food category. */}
                    <span className="veg-time">🕒 {item.time} • {item.category}</span>


                    {/* Footer containing the price and Add to Cart button. */}
                    <div className="veg-card-footer">

                      {/* Display the food item's price in Indian Rupees. */}
                      <span className="veg-price">₹{item.price}</span>

                      {/* Add to Cart Button:
                          Calls handleAddToCart() when clicked.
                          Passes the current food item to the function.
                          The button class and text change temporarily
                          when the selected item is added to the cart. */}
                      <button
                        type="button"
                        className={addedId === item.id ? 'veg-add-btn added' : 'veg-add-btn'}
                        onClick={() => handleAddToCart(item)}
                      >

                        {/* Conditional Text:
                            If the current item was just added, display Added.
                            Otherwise, display Add to Cart. */}
                        {addedId === item.id ? 'Added ✓' : 'Add to Cart'}

                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>


        {/* Footer Section:
            Displays website branding and copyright information. */}
        <footer className="kr-footer">

          {/* Website name and branding. */}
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


// Export Veg component so it can be imported and used in other files.
export default Veg;
