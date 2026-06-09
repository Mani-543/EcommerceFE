import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await API.get(
        `/products?keyword=${keyword}&category=${category}&pageNumber=${page}`
      );

      setProducts(data.products);
      setPages(data.pages);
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
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full md:w-1/2 border border-gray-300 rounded-md px-4 py-2"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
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

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            showLoginMessage={showLoginMessage}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8 gap-2 flex-wrap">
        {[...Array(pages).keys()].map((x) => (
          <button
            key={x + 1}
            onClick={() => setPage(x + 1)}
            className={`px-4 py-2 rounded-md border ${
              page === x + 1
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