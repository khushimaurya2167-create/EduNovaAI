import "./Navbar.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="logo">
        🤖 EduNova AI
      </div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Features</a></li>
        <li><a href="#">Modules</a></li>
        <li><a href="#">Hardware</a></li>
        <li><a href="#">About</a></li>
      </ul>

      <Link to="/login">
        <button className="login-btn">
          Login
        </button>
      </Link>

    </motion.nav>
  );
}

export default Navbar;