// Import React and useState hook.
import React, { useState } from 'react';

// Import Link and useNavigate for page navigation.
import { Link, useNavigate } from 'react-router-dom';

// Import Home page CSS.
import './Home.css';


// Store all food category details in an array.
// Each category contains its name, description, badge, route and image.
const categories = [
  {
    id: 'veg',
    title: 'Pure Veg Items',
    subtitle: 'Paneer, Dosas, Biryanis & Combos',
    badge: '100% Veg',
    route: '/veg',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'nonveg',
    title: 'Non-Veg Items',
    subtitle: 'Chicken Biryani, Kebabs & Curries',
    badge: 'Bestseller',
    route: '/nonveg',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'korean',
    title: 'Korean Items',
    subtitle: 'Spicy Ramen, Tteokbokki & Bibimbap',
    badge: 'Trending 🔥',
    route: '/korean',
    image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=600&q=80'
  }
];


// Main Home page component.
function Home() {

  // useState hook stores the search text entered by the user.
  // searchTerm holds the current value.
  // setSearchTerm updates the value whenever the user types.
  const [searchTerm, setSearchTerm] = useState('');

  // useNavigate hook allows us to navigate to different pages using JavaScript.
  const navigate = useNavigate();


  // handleSearch function checks the entered keyword
  // and navigates to the matching food category page.
  const handleSearch = () => {

    // Convert the search text into lowercase.
    // This makes the search case-insensitive.
    const query = searchTerm.toLowerCase();

    // Check for Korean-related keywords.
    // If matched, navigate to the Korean page.
    if (
      query.includes('korean') ||
      query.includes('ramen') ||
      query.includes('kimchi')
    ) {
      navigate('/korean');

    // Check for Non-Veg-related keywords.
    // If matched, navigate to the Non-Veg page.
    } else if (
      query.includes('chicken') ||
      query.includes('mutton') ||
      query.includes('non')
    ) {
      navigate('/nonveg');

    // If no Korean or Non-Veg keywords match,
    // navigate to the Veg page.
    } else {
      navigate('/veg');
    }
  };


  // return displays the Home page UI using JSX.
  return (
    <div className="yumm-home">

      {/* Hero Banner Section */}
      <section className="yumm-hero">

        <div className="yumm-hero-text">

          {/* Display delivery information. */}
          <span className="yumm-badge">
            ⚡ 30-Min Express Delivery
          </span>

          {/* Main heading of the Home page. */}
          <h1>
            Hungry? Order Hot & Fresh on{' '}
            <span className="brand-highlight">Yumm!!</span>
          </h1>

          {/* Short description about the food ordering application. */}
          <p>
            Explore pure vegetarian classics, spicy non-veg feasts,
            and trending Korean street food delivered straight to your door.
          </p>

         
        </div>

        {/* Display the main food banner image. */}
        <div className="yumm-hero-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
            alt="Yumm Food Spread"
          />
        </div>

      </section>


      {/* Explore Categories Section */}
      <section className="yumm-section">

        <div className="section-heading">
          <h2>What are you craving today?</h2>
          <p>Tap a category to browse full menus</p>
        </div>

        <div className="yumm-category-grid">

          {/* map() loops through the categories array.
              It creates one category card for each category. */}
          {categories.map((cat) => (

            // Link navigates to the route stored in cat.route.
            // key={cat.id} provides a unique key for each category.
            <Link
              to={cat.route}
              key={cat.id}
              className="yumm-cat-card"
            >

              {/* Display category image. */}
              <img src={cat.image} alt={cat.title} />

              {/* Display category information over the image. */}
              <div className="yumm-cat-overlay">

                <span className="cat-badge">
                  {cat.badge}
                </span>

                <h3>{cat.title}</h3>
                <p>{cat.subtitle} →</p>

              </div>
            </Link>
          ))}

        </div>
      </section>


      {/* About Us Section */}
      <section className="yumm-about-banner">

        <div className="about-banner-content">

          <span className="about-eyebrow">OUR STORY</span>

          <h2>Why Millions Love Ordering With Yumm!!</h2>

          <p>
            We partner with verified hygienic kitchens, deliver
            piping-hot meals in 30 minutes, and bring global flavors
            —from local street food to Korean delicacies—straight to your table.
          </p>

          {/* Display important information about Yumm!!. */}
          <div className="about-metrics">

            <div>
              <strong>500+</strong>
              <span>Kitchens</span>
            </div>

            <div>
              <strong>25 Min</strong>
              <span>Avg Delivery</span>
            </div>

            <div>
              <strong>4.8 ★</strong>
              <span>App Rating</span>
            </div>

          </div>

          {/* Link navigates to the About Us page. */}
          <Link to="/aboutus" className="about-cta-btn">
            Learn More About Us →
          </Link>

        </div>
      </section>

    </div>
  );
}


// Export Home component so App.js can import and display it.
export default Home;
