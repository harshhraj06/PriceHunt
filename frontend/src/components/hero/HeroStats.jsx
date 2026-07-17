const stats = [
  { value: "25K+", label: "Products" },
  { value: "20+", label: "Platforms" },
  { value: "1.5M", label: "Searches" },
  { value: "99%", label: "Accuracy" },
];

export default function HeroStats() {
  return (
    <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-lg"
        >
          <h2 className="text-3xl font-bold text-blue-400">
            {stat.value}
          </h2>

          <p className="mt-2 text-gray-400">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}