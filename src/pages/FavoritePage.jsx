import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import "./FavoritePage.css";

export default function FavoritePage({
  favorites,
  toggleFavorite,
  addToCart,
  clearFavorites
}) {
  return (
    <main className="favoritePage">
      <div className="favHeader">
        <div>
          <h1>Your Favorites 🐾</h1>
          <p>These will make their tails wag!</p>
        </div>

        {favorites.length > 0 && (
          <button onClick={clearFavorites}>
            <Trash2 size={18} />
            Clear All
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="emptyFav">
          <Heart size={70} />
          <h2>No favorites yet</h2>
          <p>Add to cart items</p>
          <Link to="/dog">Go Shopping</Link>
        </div>
      ) : (
        <section className="favGrid">
          {favorites.map((item) => (
            <div className="favCard" key={item.id}>
              <button
                className="favHeart"
                onClick={() => toggleFavorite(item)}
              >
                <Heart fill="#bd303b" color="#bd303b" />
              </button>

              <img src={item.img} alt={item.title || item.name} />

              <div className="favContent">
                <h3>{item.title || item.name}</h3>

                <p className="rating">
                  ⭐ {item.rate || "4.9"}{" "}
                  <span>({item.reviews || "128 reviews"})</span>
                </p>

                <h2>${Number(item.price).toFixed(2)}</h2>

                <button
                  className="moveCart"
                  onClick={() => addToCart(item)}
                >
                  <ShoppingCart size={19} />
                  Move to Cart
                </button>
              </div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}