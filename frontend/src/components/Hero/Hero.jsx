import "./Hero.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Play,
  Brain,
  BookOpen,
  Mic,
  ShieldCheck,
  Bot,
} from "lucide-react";

function Hero() {
  return (
    <section className="hero">

      {/* Background decorations */}
      <div className="hero-bg-orb hero-orb-one"></div>
      <div className="hero-bg-orb hero-orb-two"></div>
      <div className="hero-grid"></div>

      <div className="hero-container">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Small badge */}
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Sparkles size={16} />
            <span>AI-Powered Student Assistant</span>
          </motion.div>

          {/* Heading */}
          <h1>
            Learn Smarter.
            <br />
            <span>Achieve More.</span>
          </h1>

          <p className="hero-description">
            Meet <strong>EduNova AI</strong> — your intelligent student
            companion for learning, exam preparation, personalized study
            planning and placement readiness.
          </p>

          {/* Buttons */}
          <div className="hero-buttons">

            <Link to="/login" className="hero-primary-btn">
              Get Started
              <ArrowRight size={19} />
            </Link>

            <a href="#features" className="hero-secondary-btn">
              <Play size={17} />
              Explore EduNova
            </a>

          </div>

          {/* Trust points */}
          <div className="hero-trust">

            <div className="trust-item">
              <ShieldCheck size={18} />
              <span>Student Focused</span>
            </div>

            <div className="trust-item">
              <Brain size={18} />
              <span>AI Powered</span>
            </div>

            <div className="trust-item">
              <BookOpen size={18} />
              <span>Smart Learning</span>
            </div>

          </div>

        </motion.div>


        {/* ================= RIGHT AI VISUAL ================= */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >

          {/* Glow */}
          <div className="robot-glow"></div>

          {/* Main AI card */}
          <motion.div
            className="ai-robot-card"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >

            {/* Top status */}
            <div className="robot-card-top">

              <div className="online-status">
                <span></span>
                AI Online
              </div>

              <div className="robot-mini-icon">
                <Bot size={20} />
              </div>

            </div>

            {/* Robot */}
            <div className="robot-stage">

              <div className="robot-ring ring-one"></div>
              <div className="robot-ring ring-two"></div>

              <div className="robot-face">

                <div className="robot-antenna">
                  <span></span>
                </div>

                <div className="robot-head">

                  <div className="robot-ear left-ear"></div>
                  <div className="robot-ear right-ear"></div>

                  <div className="robot-eyes">
                    <span></span>
                    <span></span>
                  </div>

                  <div className="robot-mouth"></div>

                </div>

                <div className="robot-body">

                  <div className="robot-chest">
                    <Sparkles size={22} />
                  </div>

                  <div className="robot-body-line"></div>

                </div>

              </div>

            </div>

            {/* Robot information */}
            <div className="robot-info">

              <h2>EduNova AI</h2>

              <p>
                Your intelligent learning companion
              </p>

            </div>

            {/* Bottom features */}
            <div className="robot-features">

              <div className="robot-feature">
                <Brain size={17} />
                <span>Learn</span>
              </div>

              <div className="robot-feature">
                <BookOpen size={17} />
                <span>Prepare</span>
              </div>

              <div className="robot-feature">
                <Mic size={17} />
                <span>Talk</span>
              </div>

            </div>

          </motion.div>


          {/* Floating card 1 */}
          <motion.div
            className="floating-card floating-card-one"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-icon">
              <Brain size={19} />
            </div>

            <div>
              <strong>AI Learning</strong>
              <span>Personalized for you</span>
            </div>
          </motion.div>


          {/* Floating card 2 */}
          <motion.div
            className="floating-card floating-card-two"
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="floating-icon">
              <BookOpen size={19} />
            </div>

            <div>
              <strong>Exam Ready</strong>
              <span>Smart preparation</span>
            </div>
          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;