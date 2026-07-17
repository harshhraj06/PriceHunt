import { motion } from "framer-motion";
import SearchBar from "./SearchBar";
import TrendingSearches from "./TrendingSearches";
import HeroStats from "./HeroStats";
import FloatingCards from "./FloatingCards";
import BackgroundGlow from "./BackgroundGlow";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-black to-slate-950 text-white">

      <BackgroundGlow />

      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-between gap-12 px-6 py-20 lg:flex-row">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
            🚀 India's Smart Price Comparison Platform
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl">
            Find the
            <span className="text-blue-500"> Best Price </span>
            Before You Buy
          </h1>

          <p className="mt-6 text-lg text-gray-400">
            Compare products from Amazon, Flipkart, Croma, Reliance Digital,
            Blinkit, Zepto and many more — all from one search.
          </p>

          <SearchBar />

          <TrendingSearches />

          <HeroStats />
        </motion.div>

        {/* Right */}
        <FloatingCards />

      </div>

    </section>
  );
}