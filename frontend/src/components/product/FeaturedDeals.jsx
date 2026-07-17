import ProductCard from "./ProductCard";
import { deals } from "../../data/deals";

export default function FeaturedDeals() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-bold text-white">
            🔥 Today's Best Deals
          </h2>

          <p className="mt-2 text-gray-400">
            Hand-picked deals from top shopping platforms.
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {deals.map((deal) => (
          <ProductCard key={deal.id} product={deal} />
        ))}
      </div>
    </section>
  );
}