import { motion } from "framer-motion";

export default function FloatingCards() {
  return (
    <motion.div
      animate={{ y: [0, -15, 0] }}
      transition={{ repeat: Infinity, duration: 4 }}
      className="hidden lg:block"
    >
      <div className="w-80 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

        <img
          src="https://picsum.photos/500"
          alt="Product"
          className="rounded-2xl"
        />

        <h3 className="mt-5 text-2xl font-bold">
          iPhone 16 Pro
        </h3>

        <p className="mt-3 text-gray-400">
          Compare prices instantly
        </p>

        <div className="mt-5 flex justify-between">
          <span className="text-blue-400 font-semibold">
            Amazon
          </span>

          <span className="font-bold">
            ₹1,19,999
          </span>
        </div>

      </div>
    </motion.div>
  );
}