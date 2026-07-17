import { Search } from "lucide-react";

export default function SearchHeader() {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-xl">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search products..."
          className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-4 text-white outline-none backdrop-blur-lg focus:border-blue-500"
        />
      </div>

      <button className="rounded-xl bg-blue-600 px-6 py-4 font-semibold transition hover:bg-blue-700">
        Search
      </button>
    </div>
  );
}