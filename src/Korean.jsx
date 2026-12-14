import React from "react";
import "./Korean.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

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

function Korean() {
  const dispatch = useDispatch();

  const handleAdd = (index, name, price, description, image) => {
    const dishItem = {
      id: `korean-${index + 1}`,
      name,
      price,
      desc: description,
      image: `https://images.unsplash.com/${image}?w=600`
    };
    dispatch(addToCart(dishItem));
    toast.success(`${name} added to cart!`);
  };

  return (
    <>
      <ToastContainer position="bottom-center" autoClose={2000} />

      <div className="korean-page">
        <section className="kr-hero">
          <div>
            <span className="kr-label">🇰🇷 KOREAN FOOD FEST</span>
            <h1>Taste the <span>Korean Wave!</span></h1>
            <p>
              Explore trending Korean street food, spicy noodles,
              delicious rice bowls and amazing flavors.
            </p>
            <a href="#korean-menu" className="kr-btn">Explore Korean Menu ↓</a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900"
            alt="Korean noodles"
          />
        </section>

        <main className="kr-menu" id="korean-menu">
          <div className="kr-title">
            <div>
              <span>SEOUL SPECIALS</span>
              <h2>Trending Korean Dishes 🍜</h2>
              <p>Discover your favorite Korean flavors.</p>
            </div>
            <span className="kr-count">25 Dishes</span>
          </div>

          <div className="kr-grid">
            {koreanDishes.map(([name, price, description, image], index) => (
              <article className="kr-card" key={name}>
                <div className="kr-image">
                  <img
                    src={`https://images.unsplash.com/${image}?w=600`}
                    alt={name}
                    loading="lazy"
                  />
                </div>

                <div className="kr-info">
                  <div className="kr-name">
                    <h3>{name}</h3>
                  </div>
                  <p>{description}</p>

                  <div className="kr-bottom">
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

        <footer className="kr-footer">
          <h2>Yumm<span>!!</span></h2>
          <p>Good food. Great mood. Delivered.</p>
          <p>© 2026 Yumm!! All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}

export default Korean;