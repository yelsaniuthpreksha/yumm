import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { addToCart } from './CartSlice';
import './Veg.css';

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

const quickCategories = ['All', 'Paneer', 'Biryani', 'South Indian', 'Indo-Chinese', 'Street Food'];

function Veg() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addedId, setAddedId] = useState(null);
  const dispatch = useDispatch();

  const handleSearch = (e) => {
    e.preventDefault();
    const menuSection = document.getElementById('veg-menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 900);
  };

  const filteredItems = vegItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <ToastContainer position="bottom-center" autoClose={2000} />

      <div className="yumm-veg">
        {/* Hero Banner (Matches .yumm-hero in Home.jsx) */}
        <section className="veg-hero">
          <div className="veg-hero-text">
            <span className="veg-badge-pill">🌿 100% Pure Vegetarian Kitchens</span>
            <h1>
              Fresh & Wholesome <span className="brand-highlight">Veg</span> Feasts on{' '}
              <span className="brand-highlight">Yumm!!</span>
            </h1>
            <p>
              From rich North Indian paneer gravies and fragrant dum biryanis to crispy South Indian
              dosas—prepared in dedicated pure-veg kitchens and delivered piping hot.
            </p>

            <form className="veg-search-box" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search for paneer, masala dosa, biryani, or momos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit">Find Dish</button>
            </form>

            <div className="veg-quick-pills">
              <span>Filter:</span>
              {quickCategories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  className={selectedCategory === cat ? 'veg-pill active' : 'veg-pill'}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="veg-hero-image">
            <img
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
              alt="Yumm Pure Veg Spread"
            />
          </div>
        </section>

        {/* Veg Dish Grid (Matches .yumm-rest-grid in Home.jsx) */}
        <section className="veg-section" id="veg-menu">
          <div className="veg-section-heading">
            <div>
              <h2>Pure Veg Favorites ({filteredItems.length})</h2>
              <p>Freshly cooked to order • Separate pure-veg prep</p>
            </div>
            {selectedCategory !== 'All' && (
              <button
                type="button"
                className="veg-reset-btn"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchTerm('');
                }}
              >
                Show All Dishes
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="veg-empty-state">
              <h3>No veg dishes matched "{searchTerm}"</h3>
              <p>Try searching for Paneer, Dosa, Biryani, or clear your filter.</p>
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
            <div className="veg-grid">
              {filteredItems.map((item) => (
                <div key={item.id} className="veg-card">
                  <div className="veg-img-wrapper">
                    <img src={item.image} alt={item.name} />
                    <span className="veg-pure-tag">● PURE VEG</span>
                    <span className="veg-offer-badge">{item.offer}</span>
                  </div>

                  <div className="veg-details">
                    <div className="veg-header">
                      <h3>{item.name}</h3>
                      <span className="veg-rating">★ {item.rating}</span>
                    </div>

                    <p className="veg-desc">{item.desc}</p>
                    <span className="veg-time">🕒 {item.time} • {item.category}</span>

                    <div className="veg-card-footer">
                      <span className="veg-price">₹{item.price}</span>
                      <button
                        type="button"
                        className={addedId === item.id ? 'veg-add-btn added' : 'veg-add-btn'}
                        onClick={() => handleAddToCart(item)}
                      >
                        {addedId === item.id ? 'Added ✓' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Promotional Banners (Matches .yumm-promo-grid in Home.jsx) */}
        <section className="veg-promo-grid">
          <div className="veg-promo-card green">
            <div>
              <span className="veg-promo-tag">CODE: GREEN20</span>
              <h3>20% OFF Pure Veg Thalis</h3>
              <p>On orders above ₹249 from certified veg kitchens</p>
            </div>
            <Link to="/cart" className="veg-promo-btn">View Cart →</Link>
          </div>

          <div className="veg-promo-card dark">
            <div>
              <span className="veg-promo-tag">CRAVING MORE?</span>
              <h3>Try Trending Korean Bowls</h3>
              <p>Spicy vegetarian ramyeon & crispy kimbap rolls</p>
            </div>
            <Link to="/korean" className="veg-promo-btn">Explore Korean</Link>
          </div>
        </section>
      </div>
    </>
  );
}

export default Veg;