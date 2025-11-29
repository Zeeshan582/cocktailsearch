import { useState } from "react";
import CocktailCard from "../components/CocktailCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const removeFromFav = (drinkToRemove) => {
    const updatedFav = favorites.filter(drink => drink.idDrink !== drinkToRemove.idDrink);
    setFavorites(updatedFav);
    localStorage.setItem("favorites", JSON.stringify(updatedFav));
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-3">Favorite Cocktails</h1>

      {favorites.length === 0 && <p>No favorites yet.</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {favorites.map((drink, index) => (
          <CocktailCard key={index} drink={drink} onClick={() => {}} onRemove={() => removeFromFav(drink)} />
        ))}
      </div>
    </div>
  );
}
