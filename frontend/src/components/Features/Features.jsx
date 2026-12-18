import { motion } from "framer-motion";
import {
  BrainCircuit,
  CalendarDays,
  FileText,
  Target,
  BarChart3,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import "./Features.css";

function Features() {
  const features = [
    {
      icon: BrainCircuit,
      title: "AI Learning Assistant",
      description:
        "Get instant explanations, personalized guidance and smart answers whenever you need help.",
      tag: "AI Powered",
      className: "feature-blue",
    },
    {
      icon: CalendarDays,
      title: "Smart Study Planner",
      description:
        "Create an organized study schedule based on your subjects, goals and available study time.",
      tag: "Plan Better",
      className: "feature-green",
    },
    {
      icon: FileText,
      title: "Document Analysis",
      description:
        "Upload your notes, PDFs or study material and let EduNova AI simplify complex topics.",
      tag: "Smart Analysis",
      className: "feature-purple",
    },
    {
      icon: Target,
      title: "Exam Preparation",
      description:
        "Practice important questions, mock tests and revision topics to become exam ready.",
      tag: "Exam Ready",
      className: "feature-orange",
    },
    {
      icon: BarChart3,
      title: "Progress Tracking",
      description:
        "Track your learning progress, study time, performance and achievements in one place.",
      tag: "Track Growth",
      className: "feature-pink",
    },
    {
      icon: MessageCircle,
      title: "24/7 Doubt Solver",
      description:
        "Ask questions anytime and get simple, step-by-step explanations from your AI companion.",
      tag: "Always Available",
      className: "feature-cyan",
    },
  ];

  return (
    <section className="features-section">
      <div className="features-container">

        {/* ================= HEADER ================= */}

        <motion.div
          className="features-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-badge">
            <Sparkles size={15} />
            Powerful Learning Features
          </div>

          <h2>
            Everything You Need to
            <span> Learn Smarter</span>
          </h2>

          <p>
            EduNova AI brings intelligent learning tools together in one
            simple platform — helping you study better, prepare faster and
            achieve your academic goals.
          </p>
        </motion.div>

        {/* ================= FEATURE GRID ================= */}

        <div className="features-grid">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                className={`feature-card ${feature.className}`}
                key={feature.title}
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                }}
              >
                {/* Top */}
                <div className="feature-top">

                  <div className="feature-icon">
                    <Icon size={25} strokeWidth={2} />
                  </div>

                  <span className="feature-tag">
                    {feature.tag}
                  </span>

                </div>

                {/* Content */}
                <div className="feature-content">

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </div>

                {/* Bottom */}
                <div className="feature-bottom">

                  <span>Explore feature</span>

                  <div className="feature-arrow">
                    <ArrowUpRight size={17} />
                  </div>

                </div>

                {/* Decorative glow */}
                <div className="feature-glow"></div>
              </motion.div>
            );
          })}

        </div>

        {/* ================= BOTTOM CTA ================= */}

        <motion.div
          className="features-cta"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="cta-icon">
            <BrainCircuit size={25} />
          </div>

          <div className="cta-text">
            <h3>Your smarter learning journey starts here.</h3>
            <p>
              Let EduNova AI become your personal study companion.
            </p>
          </div>

          <motion.a
            href="/register"
            className="cta-button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Get Started
            <ArrowUpRight size={17} />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}

export default Features;