import { useEffect, useState } from "react";
import API from "../services/api";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token =
        JSON.parse(localStorage.getItem("userInfo"))?.token;

      const { data } = await API.get("/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token =
        JSON.parse(localStorage.getItem("userInfo"))?.token;

      await API.put(
        `/orders/${id}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  const cancelOrder = async (id) => {
    try {
      const token =
        JSON.parse(localStorage.getItem("userInfo"))?.token;

      await API.put(
        `/orders/${id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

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
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Order Management
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white p-10 rounded-xl shadow text-center text-gray-500">
            No Orders Found
          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between mb-4">

                  <div>
                    <h2 className="font-bold text-lg">
                      {order.user?.name}
                    </h2>

                    <p className="text-gray-500">
                      {order.user?.email}
                    </p>
                  </div>

                  <div className="mt-3 md:mt-0">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="border rounded-lg p-4 bg-gray-50 mb-4">
                  {order.orderItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between py-1"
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

                {/* Info */}
                <div className="grid md:grid-cols-3 gap-4 mb-4">

                  <div>
                    <p className="text-sm text-gray-500">
                      Total Amount
                    </p>

                    <p className="font-bold text-green-600">
                      ₹{order.totalPrice}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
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
                        ? "Paid"
                        : "Unpaid"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Order Date
                    </p>

                    <p>
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>

                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">

                  {order.status === "Pending" && (
                    <button
                      onClick={() =>
                        updateStatus(
                          order._id,
                          "Shipped"
                        )
                      }
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Mark Shipped
                    </button>
                  )}

                  {order.status === "Shipped" && (
                    <button
                      onClick={() =>
                        updateStatus(
                          order._id,
                          "Delivered"
                        )
                      }
                      className="bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                      Mark Delivered
                    </button>
                  )}

                  {order.status !== "Delivered" &&
                    order.status !== "Cancelled" && (
                      <button
                        onClick={() =>
                          cancelOrder(order._id)
                        }
                        className="bg-red-600 text-white px-4 py-2 rounded-lg"
                      >
                        Cancel Order
                      </button>
                    )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminOrders;