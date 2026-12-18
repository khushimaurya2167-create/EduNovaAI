import "./Navbar.css";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Menu,
  X,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeMenu = () => {
    setMobileMenu(false);
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="navbar-container">

        {/* ================= LOGO ================= */}
        <Link to="/home" className="navbar-logo" onClick={closeMenu}>

          <motion.div
            className="logo-icon"
            whileHover={{
              rotate: 5,
              scale: 1.06,
            }}
          >
            <Bot size={25} strokeWidth={2.2} />

            <span className="logo-sparkle">
              <Sparkles size={10} />
            </span>
          </motion.div>

          <div className="logo-text">
            <h2>
              EduNova<span>AI</span>
            </h2>

            <p>Intelligent Student Assistant</p>
          </div>

        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <ul className="nav-links">

          <li>
            <a href="/home#home">
              Home
            </a>
          </li>

          <li>
            <a href="/home#features">
              Features
            </a>
          </li>

          <li className="nav-dropdown">
            <a href="/home#modules">
              Modules
              <ChevronDown size={14} />
            </a>

            <div className="dropdown-menu">
              <a href="/dashboard">
                <Bot size={16} />
                AI Assistant
              </a>

              <a href="/study-planner">
                <Sparkles size={16} />
                Study Planner
              </a>

              <a href="/exam-prep">
                <Sparkles size={16} />
                Exam Preparation
              </a>
            </div>
          </li>

          <li>
            <a href="/home#how-it-works">
              How It Works
            </a>
          </li>

          <li>
            <a href="/home#about">
              About
            </a>
          </li>

        </ul>

        {/* ================= RIGHT BUTTONS ================= */}
        <div className="navbar-actions">

          <Link to="/login">
            <motion.button
              className="login-btn"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Login
            </motion.button>
          </Link>

          <Link to="/register">
            <motion.button
              className="start-btn"
              whileHover={{
                y: -2,
                scale: 1.02,
              }}
              whileTap={{ scale: 0.97 }}
            >
              Get Started
              <span>→</span>
            </motion.button>
          </Link>

        </div>

        {/* ================= MOBILE BUTTON ================= */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
        >
          {mobileMenu ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            className="mobile-menu"
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
          >

            <a href="/home#home" onClick={closeMenu}>
              Home
            </a>

            <a href="/home#features" onClick={closeMenu}>
              Features
            </a>

            <a href="/home#modules" onClick={closeMenu}>
              Modules
            </a>

            <a
              href="/home#how-it-works"
              onClick={closeMenu}
            >
              How It Works
            </a>

            <a href="/home#about" onClick={closeMenu}>
              About
            </a>

            <div className="mobile-actions">

              <Link to="/login" onClick={closeMenu}>
                <button className="mobile-login">
                  Login
                </button>
              </Link>

              <Link to="/register" onClick={closeMenu}>
                <button className="mobile-start">
                  Get Started →
                </button>
              </Link>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;