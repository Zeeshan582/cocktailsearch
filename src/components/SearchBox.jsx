export default function SearchBox({ setQuery }) {
  return (
    <div className="p-4">
      <input
        maxLength={1}
        type="text"
        placeholder="Search cocktail (A-Z)"
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 w-full rounded"
      />
    </div>
  );
}
