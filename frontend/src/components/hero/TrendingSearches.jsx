const trending = [
  "iPhone 16",
  "MacBook Air M4",
  "PS5",
  "Nothing Phone",
  "AirPods Pro",
];

function TrendingSearches() {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {trending.map((item) => (
        <button
          key={item}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition hover:border-blue-500 hover:text-white"
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default TrendingSearches;