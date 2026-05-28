import { useState } from "react";
import {
  Heart, ShoppingCart, Utensils, Scissors, Bone, Car
} from "lucide-react";
import "./CatPage.css";

import catHero from "../assets/cat-hero.png";
import catFood from "../assets/cat-food.png";
import catScratch from "../assets/cat-scratch.png";
import catSalmon from "../assets/cat-salmon.png";
import catCave from "../assets/cat-cave.png";
import catFeeder from "../assets/cat-feeder.png";
import catCollar from "../assets/cat-collar.png";

export default function CatPage({
  toggleFavorite,
  favorites,
  addToCart
}) {
  const [maxPrice, setMaxPrice] = useState(200);
  const [brand, setBrand] = useState("All");

  const products = [
    { id: 101, badge: "Best Seller", title: "Feather Wand Pro", desc: "Your kitty will love this! 🐾", price: 12.99, img: catFood, brand: "Royal Canin" },
    { id: 102, badge: "", title: "Cactus Scratch Post", desc: "Perfect for active paws! 🐾", price: 45.00, img: catScratch, brand: "Purina One" },
    { id: 103, badge: "", title: "Gourmet Salmon Bites", desc: "Pure nutrition, zero fillers 🐾", price: 28.99, img: catSalmon, brand: "Meow Mix" },
    { id: 104, badge: "", title: "Cozy Felt Cave", desc: "Nap time just got better 🐾", price: 59.00, img: catCave, brand: "Royal Canin" },
    { id: 105, badge: "", title: "Smart Feeder v2", desc: "Meal time, on time! 🐾", price: 89.00, img: catFeeder, brand: "Purina One" },
    { id: 106, badge: "", title: "Velvet Charm Collar", desc: "A touch of elegance 🐾", price: 18.50, img: catCollar, brand: "Meow Mix" },
  ];

  const filteredProducts = products.filter((item) => {
    const priceOk = item.price <= maxPrice;
    const brandOk = brand === "All" || item.brand === brand;
    return priceOk && brandOk;
  });

  return (
    <main className="catPage">
     
      <section className="catHero">
        <img src={catHero} alt="cat" />
        <div className="catHeroText">
          <span>NEW COLLECTION</span>
          <h1>Purr-fect Picks for<br />Your Cat</h1>
          <p>From gourmet treats to cozy retreats, discover everything your feline friend desires.</p>
          <button>Explore Favorites</button>
        </div>
      </section>

      <section className="catNeeds">
        <div><span><Utensils /></span><h3>Cat Food</h3></div>
        <div><span><Scissors /></span><h3>Grooming</h3></div>
        <div><span><Bone /></span><h3>Litter & Accessories</h3></div>
        <div><span><Car /></span><h3>Toys</h3></div>
      </section>

      <section className="catShop">
        <aside>
          <h2>Filters</h2>

          <h4>PRICE RANGE</h4>
          <input
            className="catSlider"
            type="range"
            min="0"
            max="200"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
          <p><b>$0</b><b>$200+</b></p>

          <h4>BRANDS</h4>
          {["All", "Royal Canin", "Purina One", "Meow Mix"].map((name) => (
            <label key={name}>
              <input
                type="radio"
                name="brand"
                checked={brand === name}
                onChange={() => setBrand(name)}
              />
              {name}
            </label>
          ))}

          <h4>RATING</h4>
          <div className="catStars">★★★★☆ <small>& Up</small></div>
        </aside>

        <div className="catProductsWrap">
          <div className="catTitleRow">
            <h2>All Cat Goodies</h2>
            <button>Sort by: Popularity⌄</button>
          </div>

          <div className="catProducts">
            {filteredProducts.length === 0 ? (
              <h2>No products found</h2>
            ) : (
              filteredProducts.map((item) => (
                <div className="catCard" key={item.id}>
                  <button
                    className="catFav"
                    onClick={() => toggleFavorite(item)}
                  >
                    <Heart
                      size={22}
                      color="#b92f3b"
                      fill={
                        favorites.some((fav) => fav.id === item.id)
                          ? "#b92f3b"
                          : "none"
                      }
                    />
                  </button>

                  <div className="catImgBox">
                    {item.badge && <span>{item.badge}</span>}
                    <img src={item.img} alt="" />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <div>
                    <strong>${item.price.toFixed(2)}</strong>
                    <button onClick={() => addToCart(item)}>
                      <ShoppingCart size={22} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <button className="loadMore">Load More Treasures</button>
        </div>
      </section>

      <footer className="catFooter">
        <div>
          <h2>Pawly</h2>
          <p>Making every tail wag and every purr louder with premium care and curated supplies.</p>
        </div>
        <div>
          <h3>Shop</h3>
          <p>Dog Collection</p>
          <b>Cat Collection</b>
          <p>Small Pets</p>
        </div>
        <div>
          <h3>Support</h3>
          <p>Shipping Policy</p>
          <p>Return Center</p>
          <p>Contact Vet</p>
        </div>
        <div>
          <h3>Company</h3>
          <p>About Us</p>
          <p>Privacy</p>
        </div>
      </footer>
    </main>
  );
}