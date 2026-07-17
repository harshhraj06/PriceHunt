import { FaSearch } from "react-icons/fa";

function SearchBar() {
  return (
    <div className="mx-auto mt-10 flex max-w-4xl items-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl">
      <div className="px-5 text-gray-400">
        <FaSearch size={20} />
      </div>

      <input
        type="text"
        placeholder="Search iPhone 16, MacBook Air, PS5..."
        className="flex-1 bg-transparent px-2 py-5 text-lg text-white placeholder-gray-500 outline-none"
      />

      <button className="bg-blue-600 px-8 py-5 font-semibold transition hover:bg-blue-700">
        Search
      </button>
    </div>
  );
}

export default SearchBar;