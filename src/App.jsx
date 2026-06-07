import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import PlaceOrder from "./pages/PlaceOrder";
import ProductDetails from "./pages/ProductDetails";
import AdminProducts from "./pages/AdminProducts";
import MyOrders from "./pages/MyOrders";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import AdminOrders from "./pages/AdminOrders";
import EditProduct from "./pages/EditProduct";
import Profile from "./pages/Profile";
import AdminProfile from "./pages/AdminProfile";
import AddProduct from "./pages/AddProduct";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
        
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  {/* USER PROTECTED ROUTES */}
  <Route path="/cart" element={ <ProtectedRoute> <Cart /></ProtectedRoute> }  />

  <Route path="/checkout" element={<ProtectedRoute> <Checkout /></ProtectedRoute> } />

  <Route path="/placeorder" element={ <ProtectedRoute> <PlaceOrder /> </ProtectedRoute> }/>

  <Route path="/myorders" element={ <ProtectedRoute><MyOrders /></ProtectedRoute>} />

  <Route path="/admin/orders" element={ <AdminRoute> <AdminOrders /> </AdminRoute>}/>

  <Route path="/product/:id" element={<ProductDetails />} />

  <Route path="/profile" element={<ProtectedRoute> <Profile /></ProtectedRoute> }/>

  {/* ADMIN ONLY ROUTE */}
  <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
  <Route path="/admin/product/:id/edit" element={<AdminRoute> <EditProduct /> </AdminRoute> }/>
  <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /> </AdminRoute>}/>
  <Route path="/admin/profile" element={ <AdminRoute> <AdminProfile /> </AdminRoute>}/>
  <Route path="/admin/product/add" element={ <AdminRoute><AddProduct /></AdminRoute> }/>

   </Routes>

      </BrowserRouter>
    </CartProvider>
  );
}

export default App;