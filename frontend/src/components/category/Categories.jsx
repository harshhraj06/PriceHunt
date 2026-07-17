import {
  Laptop,
  Shirt,
  ShoppingBasket,
  BookOpen,
  Dumbbell,
  House,
  Gamepad2,
  HeartPulse,
} from "lucide-react";

const categories = [
  {
    title: "Electronics",
    icon: Laptop,
    products: "12,500+ Products",
  },
  {
    title: "Fashion",
    icon: Shirt,
    products: "8,300+ Products",
  },
  {
    title: "Groceries",
    icon: ShoppingBasket,
    products: "15,200+ Products",
  },
  {
    title: "Books",
    icon: BookOpen,
    products: "3,100+ Products",
  },
  {
    title: "Sports",
    icon: Dumbbell,
    products: "2,400+ Products",
  },
  {
    title: "Home",
    icon: House,
    products: "6,700+ Products",
  },
  {
    title: "Gaming",
    icon: Gamepad2,
    products: "1,900+ Products",
  },
  {
    title: "Health",
    icon: HeartPulse,
    products: "5,200+ Products",
  },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mb-3 text-4xl font-bold text-white">
        Browse Categories
      </h2>

      <p className="mb-12 text-gray-400">
        Discover millions of products across every category.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className="group cursor-pointer rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:bg-blue-500/10"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-blue-600/20 p-4">
                <Icon className="h-8 w-8 text-blue-400" />
              </div>

              <h3 className="text-2xl font-semibold text-white">
                {category.title}
              </h3>

              <p className="mt-2 text-gray-400">
                {category.products}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}