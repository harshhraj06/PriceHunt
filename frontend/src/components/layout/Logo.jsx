import { Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30">
        <Search className="h-5 w-5 text-white" />
      </div>

      <div>
        <h1 className="text-xl font-bold text-white">PriceHunt</h1>
        <p className="text-xs text-gray-400">Compare • Save • Shop</p>
      </div>
    </Link>
  );
}