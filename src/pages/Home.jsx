import { useEffect, useState } from "react";
import SearchBox from "../components/SearchBox";
import CocktailCard from "../components/CocktailCard";
import CocktailModal from "../components/CocktailModal";

export default function Home() {
  const [query, setQuery] = useState("a");
  const [cocktails, setCocktails] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (query.length === 1) {
      fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${query}`)
        .then((res) => res.json())
        .then((data) => setCocktails(data.drinks || []));
    }
  }, [query]);

  const saveToFav = (drink) => {
    const fav = JSON.parse(localStorage.getItem("favorites")) || [];
    fav.push(drink);
    localStorage.setItem("favorites", JSON.stringify(fav));
    alert("Saved to favorites!");
  };

  return (
    <div>
      <SearchBox setQuery={setQuery} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
        {cocktails.map((drink) => (
          <CocktailCard
            key={drink.idDrink}
            drink={drink}
            onClick={() => setSelected(drink)}
          />
        ))}
      </div>

      <CocktailModal
        drink={selected}
        onClose={() => setSelected(null)}
        saveToFav={saveToFav}
      />
    </div>
  );
}
