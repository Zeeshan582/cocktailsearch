export default function CocktailCard({ drink, onClick, onRemove }) {
  return (
    <div
      onClick={onClick ? onClick : undefined}
      className="border rounded shadow hover:shadow-lg cursor-pointer p-3"
    >
      <img
        src={drink.strDrinkThumb}
        alt={drink.strDrink}
        className="rounded w-full"
      />
      <h2 className="text-lg font-semibold mt-2">{drink.strDrink}</h2>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(),
            alert("Successfully Removed from favorites!");
          }}
          className="mt-2 bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 w-full"
        >
          Remove from Favourites
        </button>
      )}
    </div>
  );
}
