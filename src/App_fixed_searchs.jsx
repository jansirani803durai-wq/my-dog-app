import React, { useMemo, useState } from "react";
import {
  PawPrint, Search, Heart, ShoppingCart, User, Menu, X, BadgeCheck,
  BriefcaseMedical, Gauge, Headphones, ThumbsUp, CircleCheck, ArrowRight,
  CalendarPlus, MapPin, Phone, Mail, Globe, UsersRound, Camera, Send,
  ChevronDown, PackageCheck, Minus, Plus
} from "lucide-react";
import "./App.css";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import DogPage from "./pages/DogPage";
import CatPage from "./pages/CatPage";

/*
Paste images in: src/assets/

hero-pets.png
category-dogs.png
category-cats.png
category-smallpets.png
expert-sarah.png
expert-michael.png
expert-elena.png
expert-james.png
breed-golden.png
breed-persian.png
breed-bulldog.png
breed-mainecoon.png
product-food.png
product-toy.png
product-vitamin.png
vet-banner.png
map.png
*/

import heroPets from "./assets/hero-pets.png";

import dogCategory from "./assets/dog-category.png";
import catCategory from "./assets/cat-category.png";
import smallPetCategory from "./assets/small-pet.png";

import expertSarah from "./assets/expert-sarah.png";
import expertMichael from "./assets/expert-michael.png";
import expertElena from "./assets/expert-elena.png";
import expertJames from "./assets/expert-james.png";

import breedGolden from "./assets/breed-golden.png";
import breedPersian from "./assets/breed-persian.png";
import breedBulldog from "./assets/breed-bulldog.png";
import breedMainecoon from "./assets/breed-mainecoon.png";

import productFood from "./assets/product-food.png";
import productToy from "./assets/product-rope.png";
import productVitamin from "./assets/product-vitamins.png";

import vetBanner from "./assets/vet-banner.png";
import mapImg from "./assets/map.png";
const products = [
  { id: 1, name: "Ancestral Grain Blend", desc: "Holistic nutrition for active breeds.", price: 45, badge: "ORGANIC", badgeClass: "red", img: productFood },
  { id: 2, name: "Tough-Tug Rope Pro", desc: "Indestructible fun for power chewers.", price: 18.5, badge: "NEW", badgeClass: "teal", img: productToy },
  { id: 3, name: "Vitality Drops 3-in-1", desc: "Omega-3 & Joint support for seniors.", price: 29.99, badge: "WELLNESS", badgeClass: "olive", img: productVitamin },
];

function Header({ cartCount }) {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "/home"],
    ["Dog", "/dog"],
    ["Cat", "/cat"],
    ["Small Pets", "/breeds"],
    ["Shop By Breeds", "/products"],
    ["Consult vet", "/faq"],

  ];

  return (
    <header className="header">
      <div className="container nav">
        <Link to="/" className="logo">
          <span><PawPrint size={22} /></span>
          Pawly
        </Link>

        <label className="search">
          <Search size={18} />
          <input placeholder="Search treats, toys, vets..." />
        </label>

        <nav className="desktopNav">
          {links.map(([label, path]) => (
            <Link key={path} to={path}>{label}</Link>
          ))}
        </nav>

        <div className="icons">
          <Link to="/wishlist"><Heart /></Link>
          <Link to="/cart" className="cartIcon">
            <ShoppingCart />
            {cartCount > 0 && <b>{cartCount}</b>}
          </Link>
          <Link to="/account"><User /></Link>
          <button className="menuBtn" onClick={() => setOpen(true)}><Menu /></button>
        </div>
      </div>

      {open && (
        <div className="mobilePanel">
          <button className="close" onClick={() => setOpen(false)}><X /></button>
          {links.map(([label, path]) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link to="/cart" onClick={() => setOpen(false)}>Cart ({cartCount})</Link>
        </div>
      )}
    </header>
  );
}

function Home({ addToCart }) {
  const navigate = useNavigate();
  const [faq, setFaq] = useState(0);

  const promise = [
    { title: "Vet–Vetted Products", desc: "Every snack and toy is hand-picked and approved by our expert veterinary panel.", icon: BriefcaseMedical, cls: "yellow", path: "/promise" },
    { title: "Fast Paw–Delivery", desc: "Swift shipping to your doorstep, because we know someone is waiting for their treats.", icon: Gauge, cls: "teal", path: "/delivery" },
    { title: "24/7 Expert Support", desc: "Real humans and animal lovers available day and night for all your pet queries.", icon: Headphones, cls: "yellow", path: "/support" },
    { title: "Happy Tail Guarantee", desc: "Not happy? No wagging tail? We'll make it right with our 30-day easy return policy.", icon: ThumbsUp, cls: "teal", path: "/guarantee" },
  ];

  const experts = [
    ["Dr. Sarah Jenkins", "Senior Nutrition Specialist", expertSarah],
    ["Dr. Michael Chen", "Behavioral Expert", expertMichael],
    ["Dr. Elena Rodriguez", "Senior Care Specialist", expertElena],
    ["Dr. James Wilson", "Emergency Care", expertJames],
  ];

  const breeds = [
    ["Golden Retriever", ["FRIENDLY", "ACTIVE"], "The quintessential family dog, known for gentle temperament and intelligence.", breedGolden],
    ["Persian Cat", ["CALM", "LUXURY"], "Famous for their long beautiful coats and quiet affectionate personalities.", breedPersian],
    ["French Bulldog", ["PLAYFUL", "ADAPTABLE"], "A small companion with a large personality, perfect for city living.", breedBulldog],
    ["Maine Coon", ["GIANT", "LOYAL"], "The gentle giant of the cat world, known for size and bushy tails.", breedMainecoon],
  ];

  const faqs = [
    ["How do I choose the right food for my puppy?", "Choose food based on age, breed size, activity level, and vet advice. Start with puppy-specific nutrition."],
    ["What is your return policy for toys?", "Unused toys can be returned within 30 days. Damaged delivery items are replaced quickly."],
    ["Are your supplements safe for seniors?", "Yes, but senior pets should use supplements after checking with a veterinarian."],
    ["Do you offer international shipping?", "This page is ready for your shipping details. You can update it later."],
  ];

  return (
    <>
      <section className="hero sectionCream">
        <div className="container heroGrid">
          <div className="heroText">
            <p className="eyebrow">PET WELLNESS STORE</p>
            <h1>Premium Care For Your Pet Needs</h1>
            <p>Treat your companions to a world of curated wellness, gourmet nutrition, and specialized care designed for their unique happiness.</p>
            <div className="heroBtns">
              <button className="btn red" onClick={() => navigate("/shop")}>Shop Now</button>
              <button className="btn teal" onClick={() => navigate("/categories")}>Explore Categories</button>
            </div>
          </div>

          <div className="heroImage">
            <img src={heroPets} alt="Pets" />
            <div className="trust" onClick={() => navigate("/promise")}>
              <BadgeCheck />
              <div>
                <small>TRUSTED BY</small>
                <b>50k+ Pet Parents</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="promise">
        <div className="container center">
          <p className="eyebrow tealText">THE PAWLY PROMISE</p>
          <h2>Why Pet Parents Love Us</h2>
          <div className="promiseGrid">
            {promise.map((item) => {
              const Icon = item.icon;
              return (
                <div className={`promiseCard ${item.cls}`} key={item.title} onClick={() => navigate(item.path)}>
                  <span><Icon /></span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="categories sectionCream">
        <div className="container">
          <div className="sectionTop">
            <div>
              <h2>Shop by Category</h2>
              <p>Tailored experiences for every member of the family.</p>
            </div>
            <button className="viewBtn" onClick={() => navigate("/categories")}>View All <ArrowRight /></button>
          </div>

          <div className="catGrid">
            <div className="catBox dogCat" onClick={() => navigate("/categories")}>
              <div>
                <b>01</b>
                <h2>Everything for Dogs</h2>
                <p>From heavy-duty chew toys to grain-free gourmet feasts.</p>
                <ul>
                  <li><CircleCheck /> Durable Gear</li>
                  <li><CircleCheck /> Puppy Nutrition</li>
                </ul>
                <button onClick={(e) => { e.stopPropagation(); navigate("/shop"); }}>Shop Canine</button>
              </div>
              <img src={dogCategory} alt="Dog category" />
            </div>

            <div className="catBox catSide" onClick={() => navigate("/categories")}>
              <h2>Feline Essentials</h2>
              <p>Pamper your cat with luxury.</p>
              <img src={catCategory} alt="Cat category" />
            </div>

            <div className="catBox smallPet" onClick={() => navigate("/categories")}>
              <div>
                <h2>Small Pet Kingdom</h2>
                <p>Specialized habitats and treats for rabbits, hamsters, and birds.</p>
                <button onClick={(e) => { e.stopPropagation(); navigate("/categories"); }}>Discover Small Pets</button>
              </div>
              <img src={smallPetCategory} alt="Small pet category" />
            </div>
          </div>
        </div>
      </section>

      <section className="experts">
        <div className="container center">
          <h2>Meet Our Experts</h2>
          <p>Our certified veterinary doctors are here to provide the highest standard of specialized care for your beloved companions.</p>
          <div className="expertGrid">
            {experts.map(([name, role, img]) => (
              <div className="expertCard" key={name} onClick={() => navigate("/experts")}>
                <img src={img} alt={name} />
                <div>
                  <h3>{name}</h3>
                  <b>{role}</b>
                  <button onClick={(e) => { e.stopPropagation(); navigate("/experts"); }}>Book Consultation</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="breeds sectionCream">
        <div className="container">
          <h2>Meet the Breeds</h2>
          <p>Finding the perfect match for your lifestyle.</p>
          <div className="breedScroll">
            {breeds.map(([name, tags, desc, img]) => (
              <div className="breedCard" key={name} onClick={() => navigate("/breeds")}>
                <img src={img} alt={name} />
                <h3>{name}</h3>
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="products sectionCream">
        <div className="container">
          <h2 className="centerTitle">Curated For Excellence</h2>
          <div className="productGrid">
            {products.map((p) => (
              <div className="productCard" key={p.id} onClick={() => navigate("/products")}>
                <div className="productImg">
                  <span className={p.badgeClass}>{p.badge}</span>
                  <img src={p.img} alt={p.name} />
                </div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="priceRow">
                  <b>${p.price.toFixed(2)}</b>
                  <button onClick={(e) => { e.stopPropagation(); addToCart(p); }}>
                    <ShoppingCart />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq">
        <div className="container center">
          <h2>Curious Minds Want to Know</h2>
          <p>Your common questions answered with a wag.</p>
          <div className="faqList">
            {faqs.map(([q, a], i) => (
              <div className="faqItem" key={q} onClick={() => setFaq(faq === i ? null : i)}>
                <div>
                  <b>{q}</b>
                  <ChevronDown />
                </div>
                {faq === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="vetCta sectionCream">
        <div className="container vetBox" onClick={() => navigate("/vet")}>
          <div>
            <span>EXPERT ADVICE</span>
            <h2>Unsure about something? Talk to a Vet.</h2>
            <p>Get instant video consultations with certified veterinarians from the comfort of your home.</p>
            <button onClick={(e) => { e.stopPropagation(); navigate("/experts"); }}>
              <CalendarPlus /> Book a Call
            </button>
          </div>
          <img src={vetBanner} alt="Vet consultation" />
        </div>
      </section>

      <section className="contact sectionCream">
        <div className="container contactGrid">
          <div>
            <h2>Let's Stay in Touch</h2>
            <div className="info" onClick={() => navigate("/contact")}>
              <span><MapPin /></span>
              <div>
                <h3>Main Sanctuary</h3>
                <p>123 Pet Wellness Ave, Suite 400<br />San Francisco, CA 94103</p>
              </div>
            </div>
            <div className="info" onClick={() => navigate("/contact")}>
              <span><Phone /></span>
              <div>
                <h3>Call Us</h3>
                <p>General: (555) PAW-LY01<br />Vet Hotline: (555) VET-CARE</p>
              </div>
            </div>
            <div className="info" onClick={() => navigate("/contact")}>
              <span><Mail /></span>
              <div>
                <h3>Email</h3>
                <p>hello@pawly.care<br />support@pawly.care</p>
              </div>
            </div>
            <h3>Follow the Fun</h3>
            <div className="socials">
              <Globe onClick={() => navigate("/contact")} />
              <UsersRound onClick={() => navigate("/contact")} />
              <Camera onClick={() => navigate("/contact")} />
            </div>
          </div>

          <div className="map" onClick={() => navigate("/contact")}>
            <img src={mapImg} alt="Map" />
            <span>Pawly<br />Sanctuary</span>
          </div>
        </div>
      </section>
    </>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footerGrid">
        <div>
          <h2>Pawly</h2>
          <p>Curating the world's finest supplies for your non-human family members. We believe in quality, longevity, and extra belly rubs.</p>
          <div className="socials">
            <Globe />
            <UsersRound />
            <PawPrint />
          </div>
        </div>

        <div>
          <b>PET CARE</b>
          <Link to="/care">Puppy Care</Link>
          <Link to="/care">Senior Wellness</Link>
          <Link to="/care">Adopt Don't Shop</Link>
        </div>

        <div>
          <b>SUSTAINABILITY</b>
          <Link to="/sustainability">Eco-Packaging</Link>
          <Link to="/sustainability">Ethical Sourcing</Link>
        </div>

        <div>
          <b>NEWSLETTER</b>
          <p>Get treats and tips in your inbox.</p>
          <div className="newsletter">
            <input placeholder="Email address" />
            <button><Send size={18} /></button>
          </div>
        </div>
      </div>
      <p className="copy">© 2024 Pawly Sanctuary. Made with love and treats.</p>
    </footer>
  );
}

function EmptyPage({ name }) {
  return (
    <section className="emptyPage">
      <PackageCheck size={56} />
      <h1>{name}</h1>
      <p>This page is empty now. Later you can add your own design here.</p>
      <Link to="/">Back to Home</Link>
    </section>
  );
}

function CartPage({ cart, setCart }) {
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  const changeQty = (id, value) => {
    setCart((prev) =>
      prev
        .map((item) => item.id === id ? { ...item, qty: item.qty + value } : item)
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <section className="emptyPage">
      <div className="cartPage">
        <h1>Your Cart</h1>

        {cart.length === 0 ? (
          <p className="center">Cart empty ah iruku pattu.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cartRow" key={item.id}>
                <img src={item.img} alt={item.name} />
                <div>
                  <b>{item.name}</b>
                  <p>${item.price.toFixed(2)}</p>
                </div>
                <button onClick={() => changeQty(item.id, -1)}><Minus size={18} /></button>
                <b>{item.qty}</b>
                <button onClick={() => changeQty(item.id, 1)}><Plus size={18} /></button>
              </div>
            ))}
            <div className="cartTotal">Total: ${total.toFixed(2)}</div>
          </>
        )}

        <div className="center">
          <Link to="/">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}

function AppLayout() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        <Route path="/dog" element={<DogPage />} />

        <Route path="/shop" element={<EmptyPage name="Shop Page" />} />
        <Route path="/categories" element={<EmptyPage name="Categories Page" />} />
        <Route path="/experts" element={<EmptyPage name="Experts Page" />} />
        <Route path="/breeds" element={<EmptyPage name="Breeds Page" />} />
        <Route path="/products" element={<EmptyPage name="Products Page" />} />
        <Route path="/faq" element={<EmptyPage name="FAQ Page" />} />
        <Route path="/contact" element={<EmptyPage name="Contact Page" />} />
        <Route path="/wishlist" element={<EmptyPage name="Wishlist Page" />} />
        <Route path="/account" element={<EmptyPage name="Account Page" />} />
        <Route path="/promise" element={<EmptyPage name="Pawly Promise Page" />} />
        <Route path="/delivery" element={<EmptyPage name="Delivery Page" />} />
        <Route path="/support" element={<EmptyPage name="Support Page" />} />
        <Route path="/guarantee" element={<EmptyPage name="Guarantee Page" />} />
        <Route path="/vet" element={<EmptyPage name="Vet Page" />} />
        <Route path="/care" element={<EmptyPage name="Pet Care Page" />} />
        <Route path="/sustainability" element={<EmptyPage name="Sustainability Page" />} />
        <Route path="/cat" element={<CatPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return <AppLayout />;
}
