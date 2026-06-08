import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const submitHandler = async (e) => {
  e.preventDefault();

  try {
    await API.post("/users/register", {
      name,
      email,
      password,
    });

    alert("Registration Successful! Please Login.");

    navigate("/login");

  } catch (error) {
    console.log(error);

    alert(
      error.response?.data?.message ||
      "Registration Failed"
    );
  }
};
  return (
  <div className="min-h-screen flex">

    {/* Left Side */}
    <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex-col justify-center items-center p-12">

      <h1 className="text-5xl font-bold mb-4">
        ShopHub
      </h1>

      <p className="text-xl text-center max-w-md">
        Create your account and start exploring
        thousands of products at the best prices.
      </p>

      <img
        src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
        alt="Shopping"
        className="w-72 mt-10"
      />
    </div>

    {/* Right Side */}
    <div className="w-full md:w-1/2 flex items-center justify-center bg-gray-50 p-6">

      <form
        onSubmit={submitHandler}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl"
      >
        <div className="text-center mb-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2">
            Register to continue shopping
          </p>

        </div>

        <div className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Create Account
          </button>

        </div>

        <div className="mt-6 text-center text-gray-600">
          Already have an account?
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 font-semibold cursor-pointer ml-2"
          >
            Login
          </span>
        </div>

      </form>

    </div>
  </div>
);
}
export default Register;