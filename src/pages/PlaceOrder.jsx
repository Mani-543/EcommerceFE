import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import API from "../services/api";

function PlaceOrder() {
  const navigate = useNavigate();

  const { cart, setCart } = useContext(CartContext);

  const shippingAddress = JSON.parse(
    localStorage.getItem("shippingAddress")
  );

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const paymentHandler = async () => {
    try {
      const token =
        JSON.parse(localStorage.getItem("userInfo"))?.token;

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      // Create Razorpay Order
      const { data } = await API.post(
        "/payment/create-order",
        {
          amount: totalPrice,
        },
        config
      );

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: data.amount,
        currency: data.currency,
        name: "My Ecommerce",
        description: "Order Payment",
        order_id: data.id,

        handler: async function (response) {
          try {
            const verifyData = {
              razorpay_order_id:
                response.razorpay_order_id,
              razorpay_payment_id:
                response.razorpay_payment_id,
              razorpay_signature:
                response.razorpay_signature,
            };

            // Verify Payment
            await API.post(
              "/payment/verify",
              verifyData,
              config
            );

            // Save Order in MongoDB
            await API.post(
              "/orders",
              {
                orderItems: cart,
                shippingAddress,
                totalPrice,
                isPaid: true,
                paidAt: Date.now(),
                paymentResult: {
                  id: response.razorpay_payment_id,
                  status: "COMPLETED",
                },
              },
              config
            );

            alert("Payment Successful 🎉");

            setCart([]);
            localStorage.removeItem("cart");
            localStorage.removeItem(
              "shippingAddress"
            );

            navigate("/myorders");
          } catch (error) {
            console.log(error);
            alert("Order Creation Failed");
          }
        },

        prefill: {
          name:
            JSON.parse(
              localStorage.getItem("userInfo")
            )?.name || "",
          email:
            JSON.parse(
              localStorage.getItem("userInfo")
            )?.email || "",
        },

        theme: {
          color: "#2563eb",
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();

    } catch (error) {
      console.log(error);
      alert("Payment Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
      <div className="bg-white w-full max-w-xl p-6 rounded-lg shadow-md">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Place Order
        </h1>

        <div className="mb-6 p-4 bg-gray-100 rounded-md">
          <h2 className="font-semibold text-gray-700 mb-2">
            Shipping Address
          </h2>

          <p className="text-gray-600 text-sm">
            {shippingAddress?.address},{" "}
            {shippingAddress?.city},{" "}
            {shippingAddress?.postalCode},{" "}
            {shippingAddress?.country}
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Order Summary
          </h2>

          <div className="space-y-2">
            {cart.map((item) => (
              <div
                key={item._id}
                className="flex justify-between text-gray-600 text-sm"
              >
                <span>
                  {item.name} × {item.qty}
                </span>

                <span>
                  ₹{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center border-t pt-4 mb-6">
          <h2 className="text-lg font-bold text-gray-800">
            Total
          </h2>

          <span className="text-xl font-bold text-green-600">
            ₹{totalPrice}
          </span>
        </div>

        <button
          onClick={paymentHandler}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
        >
          Pay Now
        </button>

      </div>
    </div>
  );
}

export default PlaceOrder;