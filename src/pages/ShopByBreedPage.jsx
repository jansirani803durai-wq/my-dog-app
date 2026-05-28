import {
  PawPrint,
  ArrowRight,
  FileText,
  Check,
  Scissors,
  Hand
} from "lucide-react";

import "./ShopByBreedPage.css";

import golden from "../assets/golden.png";
import french from "../assets/french.png";
import corgi from "../assets/corgi.png";
import mainecoon from "../assets/mainecoon.png";
import featureDog from "../assets/breed-feature.png";
import breedFood from "../assets/breed-food.png";
import training from "../assets/breed-training.png";

export default function ShopByBreedPage({
  toggleFavorite,
  favorites,
  addToCart
}) {
  const breeds = [
    {
      id: "breed-1",
      tag: "LARGE BREED",
      title: "Golden Retriever Kit",
      desc: "Energetic, Loyal & High-Maintenance Coat.",
      img: golden,
      price: 89
    },
    {
      id: "breed-2",
      tag: "APARTMENT FRIENDLY",
      title: "French Bulldog Kit",
      desc: "Playful, Smart & Sensitive Digestion.",
      img: french,
      price: 75
    },
    {
      id: "breed-3",
      tag: "ACTIVE HERDER",
      title: "Welsh Corgi Kit",
      desc: "Alert, Spirited & Prone to Joint Care Needs.",
      img: corgi,
      price: 68
    },
    {
      id: "breed-4",
      tag: "GENTLE GIANT",
      title: "Maine Coon Kit",
      desc: "Social, Fluffy & Requires Premium Hydration.",
      img: mainecoon,
      price: 95
    }
  ];

  const addBreedToCart = (item) => {
    addToCart({
      id: item.id,
      name: item.title,
      title: item.title,
      desc: item.desc,
      price: item.price,
      img: item.img,
      qty: 1
    });

    alert(`${item.title} added to cart 🛒`);
  };

  return (
    <main className="shopBreedPage">
      <section className="breedHero">
        <h1>
          Curated for your <span>unique</span> companion.
        </h1>

        <p>
          Every breed has a story, a personality, and specific needs. Select your pet
          type to explore tailored essentials.
        </p>

        <div className="breedTypeCards">
          <div className="breedTypeCard">
            <span className="dogCircle">
              <PawPrint />
            </span>

            <div>
              <h3>Shop for Dogs</h3>
              <p>32+ Breeds curated</p>
            </div>
          </div>

          <div className="breedTypeCard">
            <span className="catCircle">
              <PawPrint />
            </span>

            <div>
              <h3>Shop for Cats</h3>
              <p>18+ Breeds curated</p>
            </div>
          </div>
        </div>
      </section>

      <section className="trendingSection">
        <div className="trendingTop">
          <div>
            <h2>Trending Dog Breeds</h2>
            <p>Personalized kits based on genetic health and behavior.</p>
          </div>

          <a className="viewAll">
            View All Breeds <ArrowRight size={22} />
          </a>
        </div>

        <div className="breedCards">
          {breeds.map((item) => (
            <div className="breedCard" key={item.id}>
              <img src={item.img} alt={item.title} />

              <div className="breedInfo">
                <span>{item.tag}</span>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

                <strong>${item.price}</strong>

                <button
                  className="addBreedBtn"
                  onClick={() => addBreedToCart(item)}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="goldenSection">
        <div className="goldenLeft">
          <div className="goldenTags">
            <span>BREED SPOTLIGHT</span>
            <span>DOGS</span>
          </div>

          <h1>The Golden Standard</h1>

          <p>
            Known for their lustrous golden coats and unwavering loyalty, Golden
            Retrievers are the heart of the family. However, their active lifestyle and
            sensitive skin require a specialized approach to nutrition and grooming.
          </p>

          <div className="goldenBtns">
            <button
              className="exploreBtn"
              onClick={() => addBreedToCart(breeds[0])}
            >
              Add Golden Kit
            </button>

            <button className="careBtn">
              <FileText size={22} /> Care Guide
            </button>
          </div>
        </div>

        <div className="goldenRight">
          <img src={featureDog} alt="Golden Retriever" />

          <div className="ratingCard">
            <h4>⭐ 4.9/5 Rating</h4>
            <p>Trusted by over 15,000 Golden owners.</p>
          </div>
        </div>
      </section>

      <section className="foodGrid">
        <div className="foodCard">
          <div className="foodLeft">
            <h2>Recommended Food</h2>

            <p>
              Goldens need high DHA and Joint support. We've vetted the best formulas
              for their high energy levels.
            </p>

            <div className="foodList">
              <div>
                <span>
                  <Check size={20} />
                </span>
                Grain-Free Premium Salmon
              </div>

              <div>
                <span>
                  <Check size={20} />
                </span>
                High-Impact Glucosamine Kibble
              </div>
            </div>

            <button
              className="foodBtn"
              onClick={() =>
                addToCart({
                  id: "breed-food-1",
                  name: "Golden Nutrition Food",
                  title: "Golden Nutrition Food",
                  desc: "Premium salmon and joint support food.",
                  price: 49,
                  img: breedFood,
                  qty: 1
                })
              }
            >
              Shop Nutrition
            </button>
          </div>

          <div className="foodImg">
            <img src={breedFood} alt="food" />
          </div>
        </div>

        <div className="healthCard">
          <h2>Health Check</h2>

          <p>
            Retrievers are prone to hip dysplasia. Maintain a healthy weight and
            incorporate Omega-3 supplements early in their adult years.
          </p>

          <div className="vetTip">
            <h4>VET TIP</h4>
            <p>"Regular swimming is the best low-impact exercise for their joints."</p>
          </div>
        </div>
      </section>

      <section className="bottomGrid">
        <div className="groomCard">
          <h2>Grooming Essentials</h2>

          <p>
            That double coat needs attention twice a week to prevent matting and manage
            shedding.
          </p>

          <div className="groomBtns">
            <button
              onClick={() =>
                addToCart({
                  id: "groom-1",
                  name: "De-Shedder Tool",
                  title: "De-Shedder Tool",
                  desc: "Grooming essential for double coat dogs.",
                  price: 22,
                  img: training,
                  qty: 1
                })
              }
            >
              <Scissors size={24} /> DE-SHEDDER
            </button>

            <button
              onClick={() =>
                addToCart({
                  id: "groom-2",
                  name: "Soothing Oat Care",
                  title: "Soothing Oat Care",
                  desc: "Soothing oat grooming care.",
                  price: 18,
                  img: training,
                  qty: 1
                })
              }
            >
              <Hand size={24} /> SOOTHING OAT
            </button>
          </div>
        </div>

        <div className="mindCard">
          <img src={training} alt="training" />

          <div className="mindText">
            <h2>Master the Mind</h2>

            <p>
              Golden Retrievers thrive on positive reinforcement. They aren't just pets;
              they're partners who want to please you.
            </p>

            <a>
              Free Training Guide <ArrowRight size={22} />
            </a>
          </div>
        </div>
      </section>

      <footer className="shopFooter">
        <div className="footerGrid">
          <div>
            <h2>Pawly</h2>
            <p>Creating a tactile sanctuary for every tail, whisker, and paw.</p>
          </div>

          <div>
            <h3>Expertise</h3>
            <p>Puppy Care</p>
            <p>Senior Wellness</p>
            <p>Adopt Don't Shop</p>
          </div>

          <div>
            <h3>Company</h3>
            <p>Sustainability</p>
            <p>Shipping</p>
            <p>Privacy Policy</p>
          </div>

          <div>
            <h3>Newsletter</h3>
            <p>Join our community for fresh treat drops.</p>

            <div className="newsletter">
              <input placeholder="Email" />
              <button>→</button>
            </div>
          </div>
        </div>

        <p className="copyText">
          © 2024 Pawly Sanctuary. Made with love and treats.
        </p>
      </footer>
    </main>
  );
}