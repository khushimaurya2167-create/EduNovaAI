import "./Footer.css";
import { Link } from "react-router-dom";
import {
  Bot,
  BrainCircuit,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  ArrowUp,
  Instagram,
  Linkedin,
  Github,
} from "lucide-react";

function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* ================= BRAND ================= */}

        <div className="footer-brand">

          <Link to="/" className="footer-logo">

            <div className="footer-logo-icon">
              <Bot size={23} />
            </div>

            <div>
              <h2>EduNova<span>AI</span></h2>
              <p>Intelligent Student Assistant</p>
            </div>

          </Link>

          <p className="footer-description">
            An intelligent learning companion designed to help students
            learn smarter, prepare better and build a successful future.
          </p>

          {/* SOCIAL */}

          <div className="footer-social">

            <a href="#" aria-label="Instagram">
              <Instagram size={17} />
            </a>

            <a href="#" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>

            <a href="#" aria-label="GitHub">
              <Github size={17} />
            </a>

          </div>

        </div>


        {/* ================= QUICK LINKS ================= */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>

          <Link to="/dashboard">Dashboard</Link>

          <Link to="/study-planner">Study Planner</Link>

          <Link to="/progress">Progress</Link>

          <Link to="/profile">Profile</Link>

        </div>


        {/* ================= AI MODULES ================= */}

        <div className="footer-column">

          <h3>AI Modules</h3>

          <Link to="/chat">
            <BrainCircuit size={14} />
            AI Assistant
          </Link>

          <Link to="/study-planner">
            <BookOpen size={14} />
            Study Planner
          </Link>

          <Link to="/exam-prep">
            <GraduationCap size={14} />
            Exam Preparation
          </Link>

          <Link to="/exam-prep">
            <BriefcaseBusiness size={14} />
            Placement Preparation
          </Link>

        </div>


        {/* ================= CONTACT ================= */}

        <div className="footer-column footer-contact">

          <h3>Contact</h3>

          <div>
            <Mail size={15} />
            <span>support@edunova.ai</span>
          </div>

          <div>
            <Phone size={15} />
            <span>Student Support</span>
          </div>

          <div>
            <MapPin size={15} />
            <span>India</span>
          </div>

        </div>

      </div>


      {/* ================= BOTTOM ================= */}

      <div className="footer-bottom">

        <div className="footer-bottom-container">

          <p>
            © {new Date().getFullYear()} EduNova AI.
            All rights reserved.
          </p>

          <div className="footer-bottom-links">

            <a href="#">Privacy Policy</a>

            <a href="#">Terms of Service</a>

          </div>

          <button
            className="back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;