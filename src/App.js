// import React, { useState,useEffect } from 'react';
// import { foodItems }   from './data/foodItems';
// import FoodItem from './components/FoodItems';
// import Cart from './components/Cart';
// import { ToastContainer, toast } from 'react-toastify';
// import './App.css';

// const App = () => {
//   const [cart, setCart] = useState(() =>{
// const savedCart = localStorage.getItem('Food-cart');
// return savedCart ?
//  JSON.parse(savedCart) : [];
// });
// useEffect (() => {
//   localStorage.setItem('Food-cart', JSON.stringify(cart));
// },[cart]);

//   const handleAddToCart = (item) =>
//   {
//     const found = cart.find(cartItem => cartItem.id === item.id);
//     if (found) {
//       setCart(cart.map(i => i.id === item.id ? {...i, qty: i.qty + 1} : i));
//     } else{
//       setCart([...cart, {...item, qty: 1}]);
//     }
//     toast.success(`${item.name} added to cart!`);
//     };
//     const handleRemove = (itemId) => {
//       setCart(prev =>
//         prev.map(item => item.id ===itemId ? {...item, qty: item.qty - 1} : item)
//         .filter(item => item.qty > 0)
//       );
//       toast.info(`Item Removed`);
//     };
//       const handleClearCart = () =>{
//         setCart([]);
//         toast.warn('Cart Cleared!')
//     };
//   return (
//     <div className="App">
//       <ToastContainer />
//      <h2> Food Market</h2>
//      <div className ="container">
//      <div className="menu">{foodItems.map(item =>(<FoodItem key={item.id}
//      item={item}
//      onAdd={handleAddToCart} />
//     ))}
//     </div>
//     <Cart cartItems={cart} 
//     onAdd={handleAddToCart}
//     onRemove={handleRemove}
//     onClear={handleClearCart}
//     />
//     </div>
//     </div>
//   );

// }
// export default App;

// src/App.js


import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import {
  foodItems,
  loadSession,
  saveSession,
  loadHistory,
  saveHistory,
} from "./data/foodItems";

import TopNavbar from "./components/TopNavbar";
import LoginForm from "./components/LoginForm";
import Cart from "./components/Cart";
import OrderHistory from "./components/OrderHistory";
import Feedback from "./components/Feedback";
import About from "./components/About";
import CategoryCarousel from "./components/CategoryCarousel";
import FoodItem from "./components/FoodItems";
import CheckoutModal from "./components/CheckoutModal";
import PaymentMock from "./components/PaymentMock";
import SearchBar from "./components/SearchBar";
import DrawerNav from "./components/DrawerNav";
import { ToastContainer, toast } from "react-toastify";
import { FaShoppingCart, FaBars } from "react-icons/fa";
import { motion } from "framer-motion";

import "react-toastify/dist/ReactToastify.css";
import "./App.css";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [lastItem, setLastItem] = useState(null);
  const [user, setUser] = useState(loadSession());
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("Food-cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [orderHistory, setOrderHistory] = useState(loadHistory());
  const [tracking, setTracking] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isLoginPage = location.pathname === "/login";

  useEffect(() => {
    saveSession(user);
    localStorage.setItem("Food-cart", JSON.stringify(cart));
  }, [user, cart]);

  const handleLogin = (name) => {
    setUser({ name });
    saveSession({ name });
    navigate("/");
  };

  const handleLogout = () => {
    setUser(null);
    saveSession(null);
    setCart([]);
    navigate("/login");
  };

  const handleAdd = (item) => {
    setCart((prev) => {
      const exists = prev.find((x) => x.id === item.id);
      return exists
        ? prev.map((x) => (x.id === item.id ? { ...x, qty: x.qty + 1 } : x))
        : [...prev, { ...item, qty: 1 }];
    });
   toast.success(`${item.name} added to cart!`);

  };

  const handleRemove = (id) => {
    setCart((prev) =>
      prev.map((x) => (x.id === id ? { ...x, qty: x.qty - 1 } : x)).filter((x) => x.qty > 0)
    );
    toast.info("Item removed");
  };

  const handleClear = () => {
    setCart([]);
    toast.warn("Cart cleared");
  };

  const placeOrder = () => {
    setShowCheckout(false);
    setShowPayment(true);
  };

  const onPaymentSuccess = () => {
    const total = cart.reduce((a, x) => a + x.price * x.qty, 0).toFixed(2);
    const date = new Date().toLocaleString();
    const newOrder = { items: [...cart], total, date };
    const updatedHistory = [...orderHistory, newOrder];
    setOrderHistory(updatedHistory);
    saveHistory(updatedHistory);
    setCart([]);
    setShowPayment(false);
    setTracking(true);
    setTimeout(() => setTracking(false), 8000);
    toast.success("Order placed successfully!");
  };

  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const filteredItems = foodItems.filter(
    (item) =>
      (!selectedCategory || item.category === selectedCategory) &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
useEffect(() => {
  if (location.pathname === "/") {
    setSelectedCategory(null); // or set filtered items to all
  }
}, [location]);
  return (
    <>
      <ToastContainer />

      {!isLoginPage && <TopNavbar user={user} />}

      {user && !isLoginPage && (
        <header className="header">
          <motion.div
            className="hamburger"
            onClick={() => setDrawerOpen(true)}
            whileTap={{ scale: 0.9 }}
          >
            <FaBars size={24} />
          </motion.div>

          <h1 className="logo">🍴 Food Market</h1>

          <motion.div
            className="cart-icon"
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/cart")}
          >
            <FaShoppingCart size={24} />
            {itemCount > 0 && <span className="badge">{itemCount}</span>}
          </motion.div>
        </header>
      )}

      {/* Drawer Navigation */}
      <DrawerNav
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={(path) => {
          navigate(path);
          setDrawerOpen(false);
        }}
        onLogout={handleLogout}
      />

      {/* Order Tracking */}
      {tracking && <div className="tracking">📦 Your order is on the way... 🚚</div>}

      {/* Routes */}
      <Routes key={location.pathname} location={location}>
        <Route
          path="/"
          element={
            user ? (
              <>
                <SearchBar query={searchQuery} onChange={setSearchQuery} />
                <CategoryCarousel selected={selectedCategory} onSelect={setSelectedCategory} />

                <div className="menu">
                  {filteredItems.length ? (
                    filteredItems.map((item) => (
                      <FoodItem key={item.id} item={item} onAdd={handleAdd} />
                    ))
                  ) : (
                    <p className="no-results">No items match your search.</p>
                  )}
                </div>
              </>
            ) : (
              <LoginForm onLogin={handleLogin} />
            )
          }
        />

        <Route path="/login" element={<LoginForm onLogin={handleLogin} />} />

        <Route
          path="/cart"
          element={
            <>
              <Cart
                cartItems={cart}
                onAdd={handleAdd}
                onRemove={handleRemove}
                onClear={handleClear}
                onCheckout={() => setShowCheckout(true)}
                lastAddedItem={lastItem}
              />
              {showCheckout && (
                <CheckoutModal
                  cartItems={cart}
                  total={cart.reduce((a, x) => a + x.price * x.qty, 0)}
                  onPlace={placeOrder}
                  onClose={() => setShowCheckout(false)}
                />
              )}
              {showPayment && (
                <PaymentMock
                  total={cart.reduce((a, i) => a + i.price * i.qty, 0)}
                  onSuccess={onPaymentSuccess}
                  onCancel={() => setShowPayment(false)}
                />
              )}
            </>
          }
        />

        <Route path="/orders" element={<OrderHistory history={orderHistory} />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/about" element={<About />} />
        <Route path="/" element={<App />} />
        <Route path="/category/:category" element={<CategoryCarousel />} />
      </Routes>

      {!isLoginPage && (
        <footer className="footer">
          <motion.div
            className="footer-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p>About | Privacy | Contact</p>
            <p>© 2025 Food Market</p>
          </motion.div>
        </footer>
      )}
    </>
  );
};