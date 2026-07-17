import { Star } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40">
      <img
        src={product.image}
        alt={product.name}
        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="p-6">
        <span className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-400">
          {product.platform}
        </span>

        <h3 className="mt-4 text-xl font-bold text-white">
          {product.name}
        </h3>

        <div className="mt-3 flex items-center gap-2">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="text-gray-300">{product.rating}</span>
        </div>

        <div className="mt-5 flex items-end gap-3">
          <span className="text-2xl font-bold text-white">
            ₹{product.price?.toLocaleString() || "N/A"}
          </span>

          <span className="text-gray-500 line-through">
            {product.oldPrice ? `₹${product.oldPrice.toLocaleString()}` : ""}
          </span>
        </div>

        <p className="mt-2 text-green-400">
          {product.discount}
        </p>

        <p className="mt-2 text-sm text-gray-400">
          🚚 {product.delivery}
        </p>

        <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold transition hover:bg-blue-700">
          Compare Prices
        </button>
      </div>
    </div>
  );
}