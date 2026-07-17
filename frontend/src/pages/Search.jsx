import Layout from "../components/layout/Layout";

export default function Search() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="text-4xl font-bold text-white">
          Search Products
        </h1>

        <p className="mt-2 text-gray-400">
          Compare prices across multiple shopping platforms.
        </p>
      </section>
    </Layout>
  );
}