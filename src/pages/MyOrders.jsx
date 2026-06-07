import { useEffect, useState } from "react";
import API from "../services/api";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token =
          JSON.parse(localStorage.getItem("userInfo"))
            ?.token;

        const { data } = await API.get(
          "/orders/myorders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOrders(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Shipped":
        return "bg-blue-100 text-blue-700";

      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-4 md:p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          My Orders
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-700">
              No Orders Found
            </h2>

            <p className="text-gray-500 mt-2">
              Start shopping to place your first order.
            </p>
          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between gap-4">

                  <div>
                    <h2 className="font-bold text-lg">
                      Order ID
                    </h2>

                    <p className="text-gray-500 break-all">
                      {order._id}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        order.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.isPaid
                        ? "Paid"
                        : "Not Paid"}
                    </span>

                  </div>
                </div>

                {/* Info */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

                  <div>
                    <p className="text-gray-500 text-sm">
                      Total Amount
                    </p>

                    <p className="font-bold text-green-600 text-lg">
                      ₹{order.totalPrice}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      Items
                    </p>

                    <p className="font-semibold">
                      {order.orderItems?.length || 0}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      Order Date
                    </p>

                    <p>
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">
                      Payment
                    </p>

                    <p
                      className={
                        order.isPaid
                          ? "text-green-600 font-semibold"
                          : "text-red-600 font-semibold"
                      }
                    >
                      {order.isPaid
                        ? "Completed"
                        : "Pending"}
                    </p>
                  </div>

                </div>

                {/* Products */}
                <div className="mt-6 border-t pt-4">

                  <h3 className="font-semibold mb-3">
                    Ordered Items
                  </h3>

                  <div className="space-y-2">

                    {order.orderItems?.map(
                      (item, index) => (
                        <div
                          key={index}
                          className="flex justify-between text-sm"
                        >
                          <span>
                            {item.name} × {item.qty}
                          </span>

                          <span>
                            ₹{item.price * item.qty}
                          </span>
                        </div>
                      )
                    )}

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;