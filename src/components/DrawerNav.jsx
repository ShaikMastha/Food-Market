import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import "../styles/drawer.css";

const DrawerNav = ({ open, onClose, onLogout }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="drawer-panel"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3 }}
          >
            <div className="drawer-header">
              <h2>Food Market</h2>
              <button className="close-btn" onClick={onClose}>
                <FaTimes />
              </button>
            </div>

            <nav className="drawer-links">
              <Link to="/" onClick={onClose}>🏠 Home</Link>
              <Link to="/cart" onClick={onClose}>🛒 Cart</Link>
              <Link to="/orders" onClick={onClose}>📜 Orders</Link>
              <Link to="/feedback" onClick={onClose}>💬 Feedback</Link>
              <Link to="/about" onClick={onClose}>ℹ️ About</Link>
            </nav>

            {/* Logout Button */}
            <button className="logout-btn" onClick={() => {
              onClose();
              onLogout();
            }}>
              🚪 Logout
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DrawerNav;
