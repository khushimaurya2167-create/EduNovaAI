import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Play,
  Sparkles,
  BrainCircuit,
  BookOpen,
  GraduationCap,
  MessageCircle,
  BarChart3,
  CalendarDays,
} from "lucide-react";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero">
      {/* Background decorations */}
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>
      <div className="hero-grid"></div>

      <div className="hero-container">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles size={17} />
            <span>AI-Powered Student Assistant</span>
          </motion.div>

          {/* Heading */}
          <h1 className="hero-title">
            Learn Smarter.
            <br />
            <span>Grow Faster.</span>
          </h1>

          <p className="hero-description">
            Your intelligent AI companion for learning, exam preparation,
            study planning, doubt solving and building a successful future.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">
            <motion.button
              className="hero-primary-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/register")}
            >
              Start Learning
              <ArrowRight size={19} />
            </motion.button>

            <motion.button
              className="hero-secondary-btn"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={scrollToFeatures}
            >
              <Play size={17} />
              Explore Features
            </motion.button>
          </div>

          {/* Mini Features */}
          <div className="hero-mini-features">
            <div className="mini-feature">
              <div className="mini-icon">
                <BrainCircuit size={17} />
              </div>
              <span>AI Guidance</span>
            </div>

            <div className="mini-feature">
              <div className="mini-icon">
                <BookOpen size={17} />
              </div>
              <span>Smart Learning</span>
            </div>

            <div className="mini-feature">
              <div className="mini-icon">
                <GraduationCap size={17} />
              </div>
              <span>Exam Ready</span>
            </div>
          </div>
        </motion.div>

        {/* ================= RIGHT ROBOT ================= */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1 }}
        >

          {/* Robot Aura */}
          <div className="robot-aura"></div>
          <div className="robot-aura aura-two"></div>

          {/* Floating AI Card */}
          <motion.div
            className="floating-card ai-card"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-card-icon">
              <MessageCircle size={18} />
            </div>

            <div>
              <strong>AI Assistant</strong>
              <span>Ask me anything</span>
            </div>
          </motion.div>

          {/* Study Planner Card */}
          <motion.div
            className="floating-card planner-card"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-card-icon planner-icon">
              <CalendarDays size={18} />
            </div>

            <div>
              <strong>Study Planner</strong>
              <span>Today's goal: 3 hrs</span>
            </div>
          </motion.div>

          {/* Progress Card */}
          <motion.div
            className="floating-card progress-card"
            animate={{
              y: [0, -7, 0],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="progress-icon">
              <BarChart3 size={19} />
            </div>

            <div className="progress-info">
              <span>Learning Progress</span>
              <strong>76%</strong>
            </div>

            <div className="progress-line">
              <div></div>
            </div>
          </motion.div>

          {/* ================= ROBOT ================= */}
          <motion.div
            className="professional-robot"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >

            {/* Antenna */}
            <div className="robot-antenna">
              <div className="antenna-ball"></div>
            </div>

            {/* Head */}
            <div className="robot-head">

              {/* Ear */}
              <div className="robot-ear ear-left">
                <div></div>
              </div>

              <div className="robot-ear ear-right">
                <div></div>
              </div>

              {/* Face */}
              <div className="robot-face">

                <div className="robot-eyes">
                  <motion.div
                    className="robot-eye"
                    animate={{
                      scaleY: [1, 1, 0.15, 1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      times: [0, 0.85, 0.9, 0.95, 1],
                    }}
                  ></motion.div>

                  <motion.div
                    className="robot-eye"
                    animate={{
                      scaleY: [1, 1, 0.15, 1, 1],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      times: [0, 0.85, 0.9, 0.95, 1],
                    }}
                  ></motion.div>
                </div>

                <div className="robot-smile"></div>
              </div>
            </div>

            {/* Neck */}
            <div className="robot-neck"></div>

            {/* Body */}
            <div className="robot-body">

              {/* Chest panel */}
              <div className="robot-chest">
                <div className="chest-logo">
                  <BrainCircuit size={28} />
                </div>

                <span>EDUNOVA</span>
              </div>

              {/* Left Shoulder */}
              <div className="robot-shoulder shoulder-left"></div>

              {/* Right Shoulder */}
              <div className="robot-shoulder shoulder-right"></div>

              {/* Arms */}
              <motion.div
                className="robot-arm arm-left"
                animate={{
                  rotate: [8, 3, 8],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="robot-upper-arm"></div>
                <div className="robot-hand">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </motion.div>

              <motion.div
                className="robot-arm arm-right"
                animate={{
                  rotate: [-5, -10, -5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="robot-upper-arm"></div>
                <div className="robot-hand">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </motion.div>

            </div>

            {/* Tablet */}
            <motion.div
              className="robot-tablet"
              animate={{
                rotate: [-2, 1, -2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="tablet-screen">
                <div className="tablet-header">
                  <span>EduNova AI</span>
                  <div></div>
                </div>

                <div className="tablet-chart">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="tablet-lines">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
            </motion.div>

            {/* Bottom */}
            <div className="robot-base">
              <div></div>
              <div></div>
            </div>
          </motion.div>

          {/* Books */}
          <div className="robot-books">
            <div className="book book-one">AI & ML</div>
            <div className="book book-two">DATABASE</div>
            <div className="book book-three">PYTHON</div>
          </div>

          {/* Decorative dots */}
          <div className="decor-dot dot-one"></div>
          <div className="decor-dot dot-two"></div>
          <div className="decor-dot dot-three"></div>
          <div className="decor-ring"></div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;