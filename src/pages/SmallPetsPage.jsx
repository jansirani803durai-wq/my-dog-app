import { useState } from "react";
import { Utensils, MapPin, Car, Bed, Plus } from "lucide-react";
import "./SmallPetsPage.css";

import smallHero from "../assets/small-hero.png";
import product1 from "../assets/small-product-1.png";
import product2 from "../assets/small-product-2.png";
import product3 from "../assets/small-product-3.png";
import product4 from "../assets/small-product-4.png";
import promodog from "../assets/promo-dog.png";

export default function SmallPetsPage({ addToCart }) {
  const [animal, setAnimal] = useState("All");
  const [brand, setBrand] = useState("All");
  const [maxPrice, setMaxPrice] = useState(100);

  const products = [
    {
      id: "small-1",
      badge: "BESTSELLER",
      title: "Timothy Hay",
      name: "Timothy Hay",
      desc: "Premium Hand-Selected Cuts",
      price: 18.99,
      img: product1,
      animal: "Rabbit",
      brand: "Oxbow",
    },
    {
      id: "small-2",
      badge: "",
      title: "Hamster Wheel Pro",
      name: "Hamster Wheel Pro",
      desc: "Ultra-Quiet Bearing Tech",
      price: 34.5,
      img: product2,
      animal: "Hamster",
      brand: "Kaytee",
    },
    {
      id: "small-3",
      badge: "ECO-FRIENDLY",
      title: "Cozy Bunny Hideout",
      name: "Cozy Bunny Hideout",
      desc: "Natural Birch Wood",
      price: 42,
      img: product3,
      animal: "Rabbit",
      brand: "Oxbow",
    },
    {
      id: "small-4",
      badge: "",
      title: "Veggie Treats",
      name: "Veggie Treats",
      desc: "100% Organic Garden Veggies",
      price: 12.99,
      img: product4,
      animal: "Guinea Pig",
      brand: "Kaytee",
    },
  ];

  const filteredProducts = products.filter((item) => {
    const animalOk = animal === "All" || item.animal === animal;
    const brandOk = brand === "All" || item.brand === brand;
    const priceOk = item.price <= maxPrice;
    return animalOk && brandOk && priceOk;
  });

  const handleAddCart = (item) => {
    if (!addToCart) return;

    addToCart({
      id: item.id,
      name: item.name || item.title,
      title: item.title,
      desc: item.desc,
      price: Number(item.price),
      img: item.img,
    });
  };

  return (
    <main className="smallPetsPage">
      <section className="smallHero">
        <img src={smallHero} alt="small pets" />

        <div className="smallHeroText">
          <h1>
            Little Friends,
            <br />
            <span>Big Love 🐾</span>
          </h1>

          <p>
            Discover premium nutrition, cozy habitats, and playful essentials
            designed for your smallest companions.
          </p>

          <button type="button">Shop All Small Pets</button>
        </div>
      </section>

      <section className="smallCategory">
        <div><span><Utensils /></span><h3>FOOD</h3></div>
        <div><span><MapPin /></span><h3>HABITATS</h3></div>
        <div><span><Car /></span><h3>TOYS</h3></div>
        <div><span><Bed /></span><h3>BEDDING</h3></div>
      </section>

      <section className="smallShop">
        <div className="smallLeftSide">
          <aside className="smallFilter">
            <h2>Filters</h2>

            <h4>ANIMAL TYPE</h4>
            {["All", "Hamster", "Rabbit", "Guinea Pig", "Bird"].map((name) => (
              <label key={name}>
                <input
                  type="radio"
                  name="animal"
                  checked={animal === name}
                  onChange={() => setAnimal(name)}
                />
                <b className={animal === name ? "activeAnimal" : ""}>{name}</b>
              </label>
            ))}

            <h4>PRICE RANGE</h4>
            <input
              className="smallSlider"
              type="range"
              min="0"
              max="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />

            <p>
              <b>$0</b>
              <b>${maxPrice}+</b>
            </p>

            <h4>BRAND</h4>
            {["All", "Oxbow", "Kaytee"].map((name) => (
              <label key={name}>
                <input
                  type="radio"
                  name="brand"
                  checked={brand === name}
                  onChange={() => setBrand(name)}
                />
                <b className={brand === name ? "activeAnimal" : ""}>{name}</b>
              </label>
            ))}
          </aside>

          <div className="smallPromoCard">
            <img src={promodog} alt="Promo Dog" />
          </div>
        </div>

        <div className="smallProductsWrap">
          <div className="smallTitleRow">
            <h3>Showing {filteredProducts.length} products</h3>
            <button type="button">Sort By: Featured⌄</button>
          </div>

          <div className="smallProducts">
            {filteredProducts.length === 0 ? (
              <h2>No products found</h2>
            ) : (
              filteredProducts.map((item) => (
                <div className="smallCard" key={item.id}>
                  <div className="smallImgBox">
                    {item.badge && <span>{item.badge}</span>}
                    <img src={item.img} alt={item.title} />
                  </div>

                  <div className="smallInfo">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>

                    <div className="smallBottom">
                      <strong>${item.price.toFixed(2)}</strong>

                      <button
                        type="button"
                        onClick={() => handleAddCart(item)}
                      >
                        <Plus size={30} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <button type="button" className="loadBtn">
            Load More Treats
          </button>
        </div>
      </section>

      <footer className="smallFooter">
        <h2>Pawly</h2>

        <div className="smallFooterLinks">
          <a>PRIVACY POLICY</a>
          <a>SHIPPING INFO</a>
          <a>RETURN POLICY</a>
          <a>CONTACT US</a>
          <a>PET CARE GUIDES</a>
        </div>

        <p>© 2024 Pawly Pet Care. The Tactile Sanctuary.</p>
      </footer>
    </main>
  );
}