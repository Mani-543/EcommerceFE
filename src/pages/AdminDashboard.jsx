import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const token = JSON.parse(
                localStorage.getItem("userInfo")
            )?.token;

            const productsRes = await API.get(
                "/products/admin/all",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const ordersRes = await API.get(
                "/orders",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log("Products:", productsRes.data);
            console.log("Orders:", ordersRes.data);

            setProducts(productsRes.data);
            setOrders(ordersRes.data);

        } catch (error) {
            console.log(error);
        }
    };


    const revenue = orders.reduce(
        (acc, order) => acc + order.totalPrice,
        0
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-8">

            <h1 className="text-4xl font-bold mb-8">
                Admin Dashboard
            </h1>

            <div className="grid md:grid-cols-3 gap-6">

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-gray-500">
                        Total Products
                    </h3>

                    <p className="text-4xl font-bold text-blue-600">
                        {products.length}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-gray-500">
                        Total Orders
                    </h3>

                    <p className="text-4xl font-bold text-green-600">
                        {orders.length}
                    </p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-gray-500">
                        Revenue
                    </h3>

                    <p className="text-4xl font-bold text-purple-600">
                        ₹{revenue}
                    </p>
                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;