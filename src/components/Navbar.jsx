export default function Navbar({ setPage }) {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Search Your Taste</h1>

      <div className="space-x-4">
        <button onClick={() => setPage("home")} className="hover:underline">Home</button>
        <button onClick={() => setPage("favorites")} className="hover:underline">Favorites</button>
      </div>
    </nav>
  );
}
