import SearchCard from "./SearchCard";
import { searchResults } from "../../data/searchResults";

export default function SearchGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {searchResults.map((product) => (
        <SearchCard key={product.id} product={product} />
      ))}
    </div>
  );
}