import { Link } from "react-router-dom";

function Navbar() {
  const darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

  return (
    <nav
      className={`flex justify-between items-center px-8 py-4 shadow-lg ${
        darkMode ? "bg-gray-800 text-white" : "bg-blue-600 text-white"
      }`}
    >
      <h1 className="text-2xl font-bold">📚 BookTrack</h1>

      <div className="flex gap-6 font-semibold">
        <Link to="/" className="hover:text-yellow-300">
          Home
        </Link>

        <Link to="/favorites" className="hover:text-yellow-300">
          Favorites
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
