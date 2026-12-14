
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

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

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchTerm.toLowerCase();

    if (
      query.includes('korean') ||
      query.includes('ramen') ||
      query.includes('kimchi')
    ) {
      navigate('/korean');
    } else if (
      query.includes('chicken') ||
      query.includes('mutton') ||
      query.includes('non')
    ) {
      navigate('/nonveg');
    } else {
      navigate('/veg');
    }
  };

  return (
    <div className="yumm-home">

      {/* Hero Banner */}
      <section className="yumm-hero">
        <div className="yumm-hero-text">
          <span className="yumm-badge">
            ⚡ 30-Min Express Delivery
          </span>

          <h1>
            Hungry? Order Hot & Fresh on{' '}
            <span className="brand-highlight">Yumm!!</span>
          </h1>

          <p>
            Explore pure vegetarian classics, spicy non-veg feasts,
            and trending Korean street food delivered straight to your door.
          </p>

          <form className="yumm-search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for paneer, chicken biryani, or Korean ramen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button type="submit">
              Find Food
            </button>
          </form>

          <div className="yumm-quick-pills">
            <span>Popular:</span>
            <Link to="/veg">Paneer Tikka</Link>
            <Link to="/nonveg">Chicken Biryani</Link>
            <Link to="/korean">Buldak Ramen</Link>
          </div>
        </div>

        <div className="yumm-hero-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
            alt="Yumm Food Spread"
          />
        </div>
      </section>

      {/* Explore Categories */}
      <section className="yumm-section">
        <div className="section-heading">
          <h2>What are you craving today?</h2>
          <p>Tap a category to browse full menus</p>
        </div>

        <div className="yumm-category-grid">
          {categories.map((cat) => (
            <Link
              to={cat.route}
              key={cat.id}
              className="yumm-cat-card"
            >
              <img src={cat.image} alt={cat.title} />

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

      {/* Promotional Offers */}
      <section className="yumm-promo-grid">
        <div className="promo-card orange">
          <div>
            <span className="promo-tag">CODE: YUMM50</span>
            <h3>Flat 50% OFF First Order</h3>
            <p>Valid across all Veg & Non-Veg dishes</p>
          </div>

          <Link to="/veg" className="promo-btn">
            Order Now
          </Link>
        </div>

        <div className="promo-card dark">
          <div>
            <span className="promo-tag">K-FOOD FEST</span>
            <h3>Authentic Korean Bowls</h3>
            <p>Get free pickled radish & kimchi on ₹299+</p>
          </div>

          <Link to="/korean" className="promo-btn">
            Explore Korean
          </Link>
        </div>
      </section>

      {/* About Us */}
      <section className="yumm-about-banner">
        <div className="about-banner-content">
          <span className="about-eyebrow">OUR STORY</span>

          <h2>Why Millions Love Ordering With Yumm!!</h2>

          <p>
            We partner with verified hygienic kitchens, deliver
            piping-hot meals in 30 minutes, and bring global flavors
            —from local street food to Korean delicacies—straight to your table.
          </p>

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

          <Link to="/aboutus" className="about-cta-btn">
            Learn More About Us →
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
