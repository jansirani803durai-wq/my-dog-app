import { useState } from "react";
import {
  Heart,
  ShoppingCart,
  Utensils,
  Scissors,
  BriefcaseMedical,
  Car,
  Star,
  PartyPopper
} from "lucide-react";

import "./DogPage.css";

import heroDog from "../assets/breed-goldenone.png";
import dogFood from "../assets/dog-food.png";
import dogToy from "../assets/dog-toy.png";
import dogBed from "../assets/dog-bed.png";

export default function DogPage({
  toggleFavorite,
  favorites,
  addToCart
}) {

  const [maxPrice, setMaxPrice] = useState(500);

  const products = [
    {
      id:1,
      tag:"NUTRITION",
      title:"Wilderness Salmon & Potato Feast",
      desc:"High protein grain-free formula for active adult dogs.",
      price:24.99,
      img:dogFood,
      rate:"4.9"
    },
    {
      id:2,
      tag:"TOYS",
      title:"Indestructible Helix Chew",
      desc:"Engineered for the toughest chewers using aerospace rubber.",
      price:18.50,
      img:dogToy,
      rate:"4.8"
    },
    {
      id:3,
      tag:"WELLNESS",
      title:"DreamCloud Ortho Bed",
      desc:"Pressure-relieving memory foam for ultimate joint support.",
      price:89,
      img:dogBed,
      rate:"5.0"
    }
  ];

  const filteredProducts = products.filter(
    item => item.price <= maxPrice
  );

  return (

    <main className="dogPage">

      {/* HERO */}

      <section className="dogHero">

        <img src={heroDog} alt="" />

        <div className="dogOverlay"></div>

        <div className="dogHeroText">

          <h1>
            Happy Tails,
            <br/>
            Happy Hearts.
          </h1>

          <p>
            Discover premium care,
            nutrition, and joy tailored
            specifically for your canine
            companion.
          </p>

          <button>
            Explore Dog Shop
          </button>

        </div>

      </section>



      {/* NEED SECTION */}

      <section className="dogNeedTop">

        <h2>
          Browse by Need
        </h2>

        <b>
          YOUR PET WILL LOVE THIS 🐾
        </b>

      </section>



      <section className="needGrid">

        <div>
          <span>
            <Utensils/>
          </span>

          <h3>Food</h3>
        </div>

        <div>
          <span className="mint">
            <Scissors/>
          </span>

          <h3>Grooming</h3>
        </div>

        <div>
          <span className="cream">
            <BriefcaseMedical/>
          </span>

          <h3>Health</h3>
        </div>

        <div>
          <span>
            <Car/>
          </span>

          <h3>Toys</h3>
        </div>

      </section>



      {/* SHOP */}

      <section className="dogShop">

        {/* FILTER */}

        <aside>

          <h3>
            Price Range
          </h3>

          <input
            className="priceSlider"
            type="range"
            min="0"
            max="500"
            value={maxPrice}
            onChange={(e)=>
              setMaxPrice(
                Number(e.target.value)
              )
            }
          />

          <p>
            <b>$0</b>
            <b>${maxPrice}</b>
          </p>

          <h3>
            Popular Brands
          </h3>

          <label>
            <input type="checkbox"/>
            Royal Canin
          </label>

          <label>
            <input type="checkbox"/>
            Blue Buffalo
          </label>

          <label>
            <input type="checkbox"/>
            Purina Pro
          </label>

          <h3>
            Rating
          </h3>

          <div className="stars">
            ★★★★☆
            <small>
              &nbsp;up
            </small>
          </div>

        </aside>



        {/* PRODUCTS */}

        <div className="dogProducts">

          {filteredProducts.map((item)=>(

            <div
              className="dogProduct"
              key={item.id}
            >

              {/* HEART */}

              <button
                className="heart"
                onClick={() => toggleFavorite(item)}
              >

                <Heart
                  fill={
                    favorites.some(
                      (fav) => fav.id === item.id
                    )
                      ? "#d63b49"
                      : "none"
                  }
                  color="#d63b49"
                />

              </button>



              <img
                src={item.img}
                alt=""
              />



              <div className="productInfo">

                <p>

                  <b>
                    {item.tag}
                  </b>

                  <span>

                    <Star
                      size={14}
                      fill="#d6a51c"
                    />

                    {item.rate}

                  </span>

                </p>



                <h3>
                  {item.title}
                </h3>



                <h4>
                  {item.desc}
                </h4>



                <div>

                  <strong>
                    ${item.price}
                  </strong>



                  <button
                    onClick={() => addToCart(item)}
                  >
                    <ShoppingCart/>
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>



      {/* JOIN PACK */}

      <section className="joinPack">

        <PartyPopper/>

        <div>

          <h3>
            Join the Pack
          </h3>

          <p>
            Get 15% off your
            first dog food
            subscription.
          </p>

        </div>

        <button>
          Sign Up Now
        </button>

      </section>



      {/* FLOATING CART */}

    

    </main>
  );
}