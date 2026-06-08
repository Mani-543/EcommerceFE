import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {
  e.preventDefault();

  try {
    console.log("Sending Login Request");

    const { data } = await API.post("/users/login", {
      email,
      password,
    });

    console.log("Login Success", data);

    localStorage.setItem(
      "userInfo",
      JSON.stringify(data)
    );

    navigate("/");
  } catch (error) {
    console.log("Login Error:", error);
    console.log(error.response?.data);
  }
};


  return (
  <div className="min-h-screen flex">

    {/* Left Side */}
    <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-600 to-blue-700 text-white flex-col justify-center items-center p-12">

      <h1 className="text-5xl font-bold mb-4">
        ShopHub
      </h1>

      <p className="text-xl text-center max-w-md">
        Welcome back! Sign in to access your cart,
        orders, and exclusive deals.
      </p>

      <img
        src="https://cdn-icons-png.flaticon.com/512/295/295128.png"
        alt="Login"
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
            Welcome Back
          </h2>

          <p className="text-gray-500 mt-2">
            Login to continue shopping
          </p>

        </div>

        <div className="space-y-5">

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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Sign In
          </button>

        </div>

        <div className="mt-6 text-center text-gray-600">
          Don't have an account?
          <span
            onClick={() => navigate("/register")}
            className="text-blue-600 font-semibold cursor-pointer ml-2"
          >
            Register
          </span>
        </div>

      </form>

    </div>

  </div>
);
}
export default Login;