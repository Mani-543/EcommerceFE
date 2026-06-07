import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token =
        JSON.parse(localStorage.getItem("userInfo"))?.token;

      const { data } = await API.get(
        "/products/admin/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const editHandler = (product) => {
    navigate(`/admin/product/${product._id}/edit`);
  };

  const deleteHandler = async (id) => {
    try {
      const token =
        JSON.parse(localStorage.getItem("userInfo"))?.token;

      await API.delete(`/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(
        products.filter((p) => p._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

          <h1 className="text-3xl md:text-4xl font-bold">
            Product Management
          </h1>

          <button
            onClick={() =>
              navigate("/admin/product/add")
            }
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
          >
            + Add Product
          </button>

        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white rounded-xl shadow-lg overflow-hidden">

          <table className="w-full">

            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">
                  Image
                </th>
                <th className="p-4 text-left">
                  Product
                </th>
                <th className="p-4 text-left">
                  Category
                </th>
                <th className="p-4 text-left">
                  Price
                </th>
                <th className="p-4 text-left">
                  Stock
                </th>
                <th className="p-4 text-center">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr
                  key={product._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </td>

                  <td className="p-4 font-medium">
                    {product.name}
                  </td>

                  <td className="p-4">
                    {product.category}
                  </td>

                  <td className="p-4 text-green-600 font-bold">
                    ₹{product.price}
                  </td>

                  <td className="p-4">
                    {product.countInStock}
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          editHandler(product)
                        }
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteHandler(product._id)
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">

          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow-lg p-4"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-52 object-cover rounded-lg"
              />

              <h2 className="text-xl font-bold mt-4">
                {product.name}
              </h2>

              <p className="text-gray-500">
                {product.category}
              </p>

              <p className="text-green-600 font-bold text-lg mt-2">
                ₹{product.price}
              </p>

              <p className="mt-1">
                Stock:
                <span className="font-semibold ml-2">
                  {product.countInStock}
                </span>
              </p>

              <div className="flex gap-3 mt-4">

                <button
                  onClick={() =>
                    editHandler(product)
                  }
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteHandler(product._id)
                  }
                  className="flex-1 bg-red-500 text-white py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default AdminProducts;