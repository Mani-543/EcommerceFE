import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);

  const [menuOpen, setMenuOpen] = useState(false);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-500 shadow-md">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">

        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl md:text-4xl font-bold text-white"
          >
            ElectroHub
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 font-medium">

            {/* Guest */}
            {!userInfo && (
              <>
                <Link to="/" className="text-white hover:text-gray-200">
                  Home
                </Link>

                <Link to="/login" className="text-white hover:text-gray-200">
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-white text-blue-600 px-4 py-2 rounded-lg"
                >
                  Register
                </Link>
              </>
            )}

            {/* User */}
            {userInfo && !userInfo.isAdmin && (
              <>
                <Link to="/" className="text-white">
                  Home
                </Link>

                <Link to="/cart" className="text-white">
                  Cart ({cart.length})
                </Link>

                <Link to="/myorders" className="text-white">
                  My Orders
                </Link>

                <Link to="/profile" className="text-white">
                  👤 {userInfo.name}
                </Link>

                <button
                  onClick={logoutHandler}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}

            {/* Admin */}
            {userInfo?.isAdmin && (
              <>
                <Link
                  to="/admin/dashboard"
                  className="text-white"
                >
                  Dashboard
                </Link>

                <Link
                  to="/admin/products"
                  className="text-white"
                >
                  Products
                </Link>

                <Link
                  to="/admin/product/add"
                  className="text-white"
                >
                  Add Product
                </Link>

                <Link
                  to="/admin/orders"
                  className="text-white"
                >
                  Orders
                </Link>

                <Link
                  to="/admin/profile"
                  className="text-white"
                >
                  👨‍💼 {userInfo.name}
                </Link>

                <button
                  onClick={logoutHandler}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}

          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-xl shadow-lg p-4 flex flex-col gap-4">

            {!userInfo && (
              <>
                <Link to="/">Home</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}

            {userInfo && !userInfo.isAdmin && (
              <>
                <Link to="/">Home</Link>
                <Link to="/cart">
                  Cart ({cart.length})
                </Link>
                <Link to="/myorders">
                  My Orders
                </Link>
                <Link to="/profile">
                  👤 {userInfo.name}
                </Link>

                <button
                  onClick={logoutHandler}
                  className="bg-red-500 text-white py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}

            {userInfo?.isAdmin && (
              <>
                <Link to="/admin/dashboard">
                  Dashboard
                </Link>

                <Link to="/admin/products">
                  Products
                </Link>

                <Link to="/admin/product/add">
                  Add Product
                </Link>

                <Link to="/admin/orders">
                  Orders
                </Link>

                <Link to="/admin/profile">
                  👨‍💼 {userInfo.name}
                </Link>

                <button
                  onClick={logoutHandler}
                  className="bg-red-500 text-white py-2 rounded-lg"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;