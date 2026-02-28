import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/router";

export default function Products({ products, totalPages }) {
  const router = useRouter();
  const { page = 1, category = "", search = "" } = router.query;

  const [searchTerm, setSearchTerm] = useState(search);
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [lastSearchTerm, setLastSearchTerm] = useState("");
  const [searchCount, setSearchCount] = useState(0);

  // Debounce logic (UNCHANGED)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setLastSearchTerm(searchTerm);
      setSearchCount((prev) => prev + 1);

      router.push(
        {
          pathname: "/products",
          query: {
            ...router.query,
            search: searchTerm,
            page: 1,
          },
        },
        undefined,
        { shallow: true }
      );
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    window.getDebounceStatus = () => ({
      lastSearchTerm,
      searchCount,
    });
  }, [lastSearchTerm, searchCount]);

  const handleCategory = (cat) => {
    router.push({
      pathname: "/products",
      query: { category: cat, page: 1 },
    });
  };

  const handleNext = () => {
    router.push({
      pathname: "/products",
      query: { ...router.query, page: Number(page) + 1 },
    });
  };

  const handlePrev = () => {
    router.push({
      pathname: "/products",
      query: { ...router.query, page: Number(page) - 1 },
    });
  };

  return (
    <div className="min-h-screen">
      {/* Search + Category */}
      <div className="flex gap-4 mb-6">
        <input
          data-testid="search-input"
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded px-4 py-2 w-64"
        />

        <button
          data-testid="category-filter-electronics"
          onClick={() => handleCategory("electronics")}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Electronics
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            data-testid="product-item"
            className="border p-4 rounded shadow"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 object-contain mx-auto"
            />
            <h2 className="font-semibold mt-4">{product.title}</h2>
            <p className="text-gray-600">${product.price}</p>
            <Link href={`/products/${product.id}`}>
              <button className="mt-3 bg-green-500 text-white px-4 py-2 rounded">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-between mt-8">
        {page > 1 && (
          <button
            data-testid="pagination-prev"
            onClick={handlePrev}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Prev
          </button>
        )}

        {page < totalPages && (
          <button
            data-testid="pagination-next"
            onClick={handleNext}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}

// SSR (UNCHANGED)
export async function getServerSideProps(context) {
  const { page = 1, category = "", search = "" } = context.query;

  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/products`
  );

  let products = res.data;

  if (category) {
    products = products.filter((p) => p.category === category);
  }

  if (search) {
    products = products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  const pageNumber = Number(page);
  const perPage = 10;
  const start = (pageNumber - 1) * perPage;
  const end = start + perPage;

  const paginatedProducts = products.slice(start, end);
  const totalPages = Math.ceil(products.length / perPage);

  return {
    props: {
      products: paginatedProducts,
      totalPages,
    },
  };
}