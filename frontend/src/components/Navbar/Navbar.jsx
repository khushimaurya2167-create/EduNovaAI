import "./Navbar.css";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Menu,
  X,
  Home,
  Sparkles,
  Layers3,
  MessageCircle,
  Info,
  LogIn,
  LayoutDashboard,
} from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Features",
      path: "/#features",
      icon: Sparkles,
    },
    {
      name: "Modules",
      path: "/#modules",
      icon: Layers3,
    },
    {
      name: "AI Chat",
      path: "/chat",
      icon: MessageCircle,
    },
    {
      name: "About",
      path: "/#about",
      icon: Info,
    },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="navbar-container">

        {/* LOGO */}

        <Link to="/" className="navbar-logo" onClick={closeMenu}>

          <div className="logo-icon">
            <Bot size={23} />
          </div>

          <div className="logo-text">
            <h2>
              EduNova<span>AI</span>
            </h2>

            <p>Intelligent Student Assistant</p>
          </div>

        </Link>


        {/* DESKTOP NAVIGATION */}

        <div className="desktop-nav">

          {navItems.map((item) => {

            const Icon = item.icon;

            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`nav-item ${
                  isActive ? "active" : ""
                }`}
              >
                <Icon size={15} />
                {item.name}
              </Link>
            );
          })}

        </div>


        {/* RIGHT SIDE */}

        <div className="navbar-actions">

          <Link to="/login" className="login-link">

            <LogIn size={16} />

            <span>Login</span>

          </Link>

          <Link to="/dashboard" className="dashboard-btn">

            <LayoutDashboard size={16} />

            Dashboard

          </Link>

        </div>


        {/* MOBILE MENU BUTTON */}

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>

      </div>


      {/* MOBILE MENU */}

      <AnimatePresence>

        {menuOpen && (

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

            {navItems.map((item) => {

              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className="mobile-nav-item"
                  onClick={closeMenu}
                >
                  <Icon size={17} />
                  {item.name}
                </Link>
              );

            })}


            <Link
              to="/login"
              className="mobile-login"
              onClick={closeMenu}
            >
              <LogIn size={17} />
              Login
            </Link>


            <Link
              to="/dashboard"
              className="mobile-dashboard"
              onClick={closeMenu}
            >
              <LayoutDashboard size={17} />
              Dashboard
            </Link>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.nav>
  );
}

export default Navbar;