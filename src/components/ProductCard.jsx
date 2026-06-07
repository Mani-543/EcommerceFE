import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-52 object-cover rounded-lg"
      />

      <h2 className="mt-3 text-xl font-semibold">
        {product.name}
      </h2>

      <p className="text-green-600 font-bold text-lg">
        ₹{product.price}
      </p>

      <Link to={`/product/${product._id}`}>
        <button
          className="w-full mt-3 bg-blue-600 text-white py-3 font-semibold rounded-lg shadow-md
             hover:bg-blue-700 hover:scale-105 hover:shadow-xl
             transition-all duration-300"
        >
          Add To Cart
        </button>

      </Link>
    </div >
  );
}

export default ProductCard;
