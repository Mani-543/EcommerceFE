import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AddProduct() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [category, setCategory] = useState("");
    const [countInStock, setCountInStock] = useState("");
    const [description, setDescription] = useState("");
    const [brand, setBrand] = useState("");

    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            const token =
                JSON.parse(localStorage.getItem("userInfo"))?.token;

            await API.post(
                "/products",
                {
                    name,
                    brand,
                    price,
                    image,
                    category,
                    countInStock,
                    description,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert("Product Added Successfully");

            navigate("/admin/products");

        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed to add product"
            );
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 p-6">

            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

                <h1 className="text-3xl font-bold mb-8">
                    Add Product
                </h1>

                <form
                    onSubmit={submitHandler}
                    className="space-y-5"
                >

                    <input
                        type="text"
                        placeholder="Product Name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                        className="w-full border p-3 rounded-lg"
                    />
                    <input
                        type="text"
                        placeholder="Brand"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        className="w-full border p-3 rounded-lg"
                    />
                    <input
                        type="number"
                        placeholder="Price"
                        value={price}
                        onChange={(e) =>
                            setPrice(e.target.value)
                        }
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        placeholder="Image URL"
                        value={image}
                        onChange={(e) =>
                            setImage(e.target.value)
                        }
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        placeholder="Category"
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        placeholder="Stock"
                        value={countInStock}
                        onChange={(e) =>
                            setCountInStock(e.target.value)
                        }
                        className="w-full border p-3 rounded-lg"
                    />

                    <textarea
                        rows="4"
                        placeholder="Description"
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                    >
                        Add Product
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AddProduct;