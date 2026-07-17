import Layout from "../components/layout/Layout";
import Hero from "../components/hero/Hero";
import Categories from "../components/category/Categories";
import FeaturedDeals from "../components/product/FeaturedDeals";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Categories />
      <FeaturedDeals />
    </Layout>
  );
}