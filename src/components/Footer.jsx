function Footer() {
  const darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

  return (
    <footer
      className={`mt-16 py-8 ${
        darkMode ? "bg-gray-800 text-white" : "bg-blue-600 text-white"
      }`}
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold">📚 BookTrack</h2>

        <p className="mt-2">Temukan buku favoritmu dengan mudah.</p>

        <p className="mt-4 text-sm opacity-80">
          © 2026 BookTrack | Developed by Kayla Putri Raihanah
        </p>
      </div>
    </footer>
  );
}

export default Footer;
