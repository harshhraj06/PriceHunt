import Layout from "../components/layout/Layout";
import SearchHeader from "../components/search/SearchHeader";
import FilterSidebar from "../components/search/FilterSidebar";
import SortDropdown from "../components/search/SortDropdown";
import SearchGrid from "../components/search/SearchGrid";
const [query, setQuery] = useState("");
const [selectedPlatform, setSelectedPlatform] = useState("All");
const [sortBy, setSortBy] = useState("price");

export default function Search() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <SearchHeader />

        <div className="mb-6 flex justify-end">
          <SortDropdown />
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <FilterSidebar />
          <SearchGrid />
        </div>
      </section>
    </Layout>
  );
}