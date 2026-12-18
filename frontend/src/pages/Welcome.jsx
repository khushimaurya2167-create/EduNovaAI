import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Sparkles,
  BookOpen,
  GraduationCap,
} from "lucide-react";

import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();

useEffect(() => {
  const timer = setTimeout(() => {
    navigate("/home");
  }, 3000);

  return () => clearTimeout(timer);
}, [navigate]);

  return (
    <div className="welcome-page">

      {/* Background Effects */}

      <div className="welcome-bg-circle circle-one"></div>
      <div className="welcome-bg-circle circle-two"></div>
      <div className="welcome-bg-circle circle-three"></div>

      {/* Main Content */}

      <div className="welcome-content">

        {/* AI Icon */}

        <motion.div
          className="welcome-logo"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            duration: 0.8,
            type: "spring",
          }}
        >
          <div className="welcome-logo-inner">
            <BrainCircuit size={48} />
          </div>

          <div className="welcome-pulse"></div>
        </motion.div>

        {/* Brand */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.3,
          }}
        >

          <h1 className="welcome-title">
            EduNova<span>AI</span>
          </h1>

          <p className="welcome-subtitle">
            Intelligent Student Assistant
          </p>

        </motion.div>

        {/* Description */}

        <motion.p
          className="welcome-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.7,
          }}
        >
          Learn smarter. Prepare better.
          <br />
          Build your future with AI.
        </motion.p>

        {/* Loading */}

        <motion.div
          className="welcome-loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1,
          }}
        >

          <div className="loading-text">
            <span>Preparing your learning space</span>
            <span className="loading-dots">...</span>
          </div>

          <div className="loading-bar">
            <motion.div
              className="loading-progress"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2.6,
                ease: "easeInOut",
              }}
            ></motion.div>
          </div>

        </motion.div>

        {/* Features */}

        <motion.div
          className="welcome-features"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.2,
            duration: 0.6,
          }}
        >

          <div className="welcome-feature">
            <BookOpen size={15} />
            <span>Smart Learning</span>
          </div>

          <div className="welcome-feature">
            <Sparkles size={15} />
            <span>AI Assistance</span>
          </div>

          <div className="welcome-feature">
            <GraduationCap size={15} />
            <span>Exam Preparation</span>
          </div>

        </motion.div>

        <p className="welcome-footer">
          Powered by EduNova AI
        </p>

      </div>
    </div>
  );
}

export default Welcome;