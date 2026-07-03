import { useEffect, useState, useCallback } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(searchInput);
      setPage(1); // Reset to first page when searching
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await API.get(
          `/products?keyword=${keyword}&category=${category}&pageNumber=${page}`
        );

        setProducts(data.products);
        setPages(data.pages);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [keyword, category, page]);

  const showLoginMessage = () => {
    setMessage("Please login first to add products to cart");

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-300 to-indigo-100 p-6">

      {/* Login Message */}
      {message && (
        <div className="fixed top-20 right-5 bg-red-500 text-white px-5 py-3 rounded-lg shadow-lg z-50">
          {message}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search Products..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full md:w-1/2 border border-gray-300 rounded-md px-4 py-2"
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="w-full md:w-1/4 border border-gray-300 rounded-md px-4 py-2"
        >
          <option value="">All Categories</option>
          <option value="Mobile">Mobile</option>
          <option value="Laptop">Laptop</option>
          <option value="Watch">Watch</option>
          <option value="Audio">Audio</option>
          <option value="Gaming">Gaming</option>
        </select>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <p className="text-gray-600">Loading products...</p>
        </div>
      )}

      {/* Products */}
      {!loading && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              showLoginMessage={showLoginMessage}
            />
          ))}
        </div>
      )}

      {/* No Products Found */}
      {!loading && products.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-600">No products found.</p>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-8 gap-2 flex-wrap">
        {[...Array(pages).keys()].map((x) => (
          <button
            key={x + 1}
            onClick={() => setPage(x + 1)}
            className={`px-4 py-2 rounded-md border ${page === x + 1
                ? "bg-blue-600 text-white"
                : "bg-white"
              }`}
          >
            {x + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Home;