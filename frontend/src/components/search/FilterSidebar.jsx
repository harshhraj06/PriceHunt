export default function FilterSidebar() {
  return (
    <aside className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg">
      <h2 className="mb-6 text-xl font-bold text-white">
        Filters
      </h2>

      <div className="space-y-4 text-gray-300">
        <label className="flex items-center gap-2">
          <input type="checkbox" />
          Amazon
        </label>

        <label className="flex items-center gap-2">
          <input type="checkbox" />
          Flipkart
        </label>

        <label className="flex items-center gap-2">
          <input type="checkbox" />
          Croma
        </label>

        <label className="flex items-center gap-2">
          <input type="checkbox" />
          Reliance Digital
        </label>
      </div>
    </aside>
  );
}