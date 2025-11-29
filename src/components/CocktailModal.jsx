export default function CocktailModal({ drink, onClose, saveToFav }) {
  if (!drink) return null;

  const ingredients = [];

  for (let i = 1; i <= 15; i++) {
    const ing = drink[`strIngredient${i}`];
    const measure = drink[`strMeasure${i}`];
    if (ing) ingredients.push(`${ing} - ${measure || ""}`);
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center">
      <div className="bg-white w-96 p-5 rounded shadow-lg">
        <img src={drink.strDrinkThumb} alt="" className="rounded w-full" />
        <h2 className="text-2xl font-bold mt-3">{drink.strDrink}</h2>

        <h3 className="font-semibold mt-3">Ingredients:</h3>
        <ul className="list-disc ml-5">
          {ingredients.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))}
        </ul>

        <h3 className="font-semibold mt-3">Instructions:</h3>
        <p>{drink.strInstructions}</p>

        <div className="flex justify-between mt-4">
          <button onClick={onClose} className="bg-gray-500 text-white px-4 py-1 rounded">
            Close
          </button>

          <button onClick={() => saveToFav(drink)} className="bg-blue-600 text-white px-4 py-1 rounded">
            Save
          </button>
          
        </div>
      </div>
    </div>
  );
}
