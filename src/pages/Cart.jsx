import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-4 md:p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              Your Cart is Empty 🛒
            </h2>

            <p className="text-gray-500 mt-2">
              Add products to start shopping.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* LEFT SIDE */}
            <div className="lg:col-span-2">

              <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">

                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl md:text-2xl font-bold">
                    Cart Items
                  </h2>

                  <span className="text-gray-500 text-sm md:text-base">
                    {cart.length} Items
                  </span>
                </div>

                <div className="space-y-4">

                  {cart.map((item) => (
                    <div
                      key={item._id}
                      className="border rounded-xl p-4 hover:shadow-lg transition duration-300"
                    >
                      <div className="flex flex-col sm:flex-row gap-4">

                        {/* Image */}
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full sm:w-28 h-48 sm:h-28 object-cover rounded-lg border"
                        />

                        {/* Details */}
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-800">
                            {item.name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Category: {item.category || "Electronics"}
                          </p>

                          <p className="text-sm text-gray-500">
                            Brand: {item.brand || "Premium"}
                          </p>

                          <p className="text-green-600 font-bold mt-1">
                            ₹{item.price}
                          </p>

                          <p className="text-sm mt-1">
                            Status:
                            <span className="text-green-600 ml-1">
                              In Stock
                            </span>
                          </p>

                          <p className="text-gray-500 text-sm mt-1">
                            Subtotal: ₹{item.price * item.qty}
                          </p>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-col gap-3 justify-center">

                          <div className="flex items-center border rounded-lg overflow-hidden w-fit">

                            <button
                              onClick={() => decreaseQty(item._id)}
                              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                            >
                              -
                            </button>

                            <span className="w-10 sm:w-12 text-center font-semibold">
                              {item.qty}
                            </span>

                            <button
                              onClick={() => increaseQty(item._id)}
                              className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-lg font-bold"
                            >
                              +
                            </button>

                          </div>

                          <button
                            onClick={() => removeItem(item._id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                          >
                            Remove
                          </button>

                        </div>

                      </div>
                    </div>
                  ))}

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div>

              <div className="bg-white rounded-xl shadow-lg p-6 lg:sticky lg:top-5">

                <h2 className="text-2xl font-bold mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4">

                  <div className="flex justify-between">
                    <span>Total Items</span>

                    <span className="font-medium">
                      {cart.reduce(
                        (acc, item) =>
                          acc + item.qty,
                        0
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{total}</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>

                    <span className="text-green-600">
                      Free
                    </span>
                  </div>

                  <hr />

                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>

                    <span className="text-green-600">
                      ₹{total}
                    </span>
                  </div>

                </div>

                <button
                  onClick={() =>
                    navigate("/checkout")
                  }
                  className="w-full mt-6 bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 text-white py-3 rounded-lg font-semibold shadow-md"
                >
                  Proceed To Checkout →
                </button>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Cart;