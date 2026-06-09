import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
    };

    fetchProduct();
  }, [id]);

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading...
      </div>
    );


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 py-12 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">

        <div className="grid md:grid-cols-2 gap-10 p-10">

          {/* Left Side - Image */}
          <div className="bg-gray-100 rounded-2xl flex items-center justify-center p-8">
            <img
              src={product.image}
              alt={product.name}
              className="h-96 object-contain"
            />
          </div>

          {/* Right Side - Details */}
          <div className="flex flex-col justify-center">

            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              {product.category}
            </span>

            <h1 className="text-4xl font-bold text-gray-800 mt-2">
              {product.name}
            </h1>

            <p className="text-gray-500 mt-2">
              Brand: {product.brand}
            </p>

            <p className="text-gray-600 mt-6 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-8">
              <span className="text-4xl font-bold text-green-600">
                ₹{product.price}
              </span>
            </div>

            <div className="mt-8">
              <button
                onClick={() => {
                  const userInfo = localStorage.getItem("userInfo");

                  if (!userInfo) {
                    alert("Please login first");
                    return;
                  }

                  addToCart(product);
                  alert(`${product.name} added to cart successfully!`);
                }}
                className="w-full mt-3 bg-blue-600 text-white py-3 font-semibold rounded-lg shadow-md
             hover:bg-blue-700 hover:scale-105 hover:shadow-xl
             transition-all duration-300">
                Add To Cart
              </button>
            </div>

            <div className="mt-8 border-t pt-6">
              <div className="flex justify-between text-gray-600">
                <span>Brand</span>
                <span>{product.brand}</span>
              </div>

              <div className="flex justify-between text-gray-600 mt-3">
                <span>Category</span>
                <span>{product.category}</span>
              </div>

              <div className="flex justify-between text-gray-600 mt-3">
                <span>Stock</span>
                <span>{product.countInStock}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );


}

export default ProductDetails;