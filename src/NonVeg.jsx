import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

const getImageUrl = (img) =>
  img.startsWith("http") ? img : `https://images.unsplash.com/${img}?w=600`;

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

function NonVeg() {
  const dispatch = useDispatch();

  const handleAdd = (index, name, price, description, image) => {
    const dishItem = {
      id: `nonveg-${index + 1}`,
      name,
      price,
      desc: description,
      image: getImageUrl(image)
    };
    dispatch(addToCart(dishItem));
    toast.success(`${name} added to cart!`);
  };

  return (
    <>
      <ToastContainer position="bottom-center" autoClose={2000} />

      <div className="nonveg-page">
        <section className="nv-hero">
          <div>
            <span className="nv-label">🔥 TASTE THE MAGIC</span>
            <h1>Non-Veg <span>Specials!</span></h1>
            <p>
              Delicious biryanis, juicy kebabs, spicy curries
              and more. Find your next favorite meal!
            </p>
            <a href="#nonveg-menu" className="nv-btn">
              Explore Menu ↓
            </a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"
            alt="Delicious food"
          />
        </section>

        <main className="nv-menu" id="nonveg-menu">
          <div className="nv-title">
            <div>
              <span>OUR COLLECTION</span>
              <h2>Non-Veg Delights 🍗</h2>
              <p>Prepared to make every bite memorable.</p>
            </div>
            <span className="nv-count">25 Dishes</span>
          </div>

          <div className="nv-grid">
            {dishes.map(([name, price, description, image], index) => (
              <article className="nv-card" key={name}>
                <div className="nv-image">
                  <img
                    src={getImageUrl(image)}
                    alt={name}
                    loading="lazy"
                  />
                  <span>🔴 NON-VEG</span>
                </div>

                <div className="nv-info">
                  <div className="nv-name">
                    <h3>{name}</h3>
                  </div>
                  <p>{description}</p>

                  <div className="nv-bottom">
                    <strong>₹{price}</strong>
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

        <footer className="nv-footer">
          <h2>Yumm<span>!!</span></h2>
          <p>Good food. Great mood. Delivered.</p>
          <p>© 2026 Yumm!! All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}

export default NonVeg;