import "./Hero.css";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      {/* LEFT */}
      <div className="hero-left">

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Intelligent
          <br />
          <span>Student Assistant</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .4 }}
        >
          EduNova AI is an intelligent learning assistant designed
          to help students understand concepts, prepare for exams,
          create personalized study plans and improve placement
          readiness.
        </motion.p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Get Started
          </button>

          <button className="secondary-btn">
            Learn More
          </button>

        </div>

      </div>

      {/* RIGHT */}

      <motion.div
        className="hero-right"
        animate={{
          y:[0,-20,0]
        }}
        transition={{
          duration:3,
          repeat:Infinity
        }}
      >

        <div className="robot-placeholder">

          <div className="robot-icon">
              🤖
          </div>

          <h2>EduNova AI</h2>

          <p>AI Learning Robot</p>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;