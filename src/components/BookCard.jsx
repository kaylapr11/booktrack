import { useNavigate } from "react-router-dom";
import { useState } from "react";

function BookCard({
  cover,
  title,
  author,
  year,
  language,
  publisher,
  workKey,
  darkMode,
}) {
  const navigate = useNavigate();

  const [isFavorite, setIsFavorite] = useState(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    return favorites.some((book) => book.title === title);
  });

  const saveFavorite = (e) => {
    e.stopPropagation();

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      alert("Buku sudah ada di favorit!");
      return;
    }

    favorites.push({
      cover,
      title,
      author,
      year,
      language,
      publisher,
      workKey,
    });

    localStorage.setItem("favorites", JSON.stringify(favorites));

    setIsFavorite(true);

    // Update jumlah favorit di Navbar
    window.dispatchEvent(new Event("favoriteChanged"));

    alert("Buku berhasil ditambahkan!");
  };

  // Fungsi membuka halaman Detail
  const goToDetail = () => {
    navigate("/detail", {
      state: {
        cover,
        title,
        author,
        year,
        language,
        publisher,
        workKey,
      },
    });
  };

  return (
    <div
      className={`w-60 h-[520px] rounded-xl shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
      }`}
    >
      <img
        src={cover}
        alt={title}
        className="w-full h-72 object-cover"
        onError={(e) => {
          e.target.src = "https://placehold.co/240x320?text=No+Cover";
        }}
      />

      <div className="flex flex-col flex-1 p-4">
        <h2 className="text-lg font-bold line-clamp-2 min-h-[56px]">{title}</h2>

        <p
          className={`mt-2 text-sm min-h-[40px] ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {author}
        </p>

        <div className="mt-auto flex gap-2">
          <button
            onClick={goToDetail}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            📖 Detail
          </button>

          <button
            onClick={saveFavorite}
            className={`flex-1 py-2 rounded-lg text-white transition ${
              isFavorite
                ? "bg-green-600 cursor-default"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {isFavorite ? "✅ Favorit" : "❤️ Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
