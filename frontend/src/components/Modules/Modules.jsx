import { motion } from "framer-motion";
import {
  Bot,
  CalendarDays,
  FileSearch,
  GraduationCap,
  BarChart3,
  MessageCircleQuestion,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Modules.css";

const modules = [
  {
    icon: Bot,
    title: "AI Assistant",
    description:
      "Ask questions, clear doubts and learn concepts with your personal AI study companion.",
    tag: "24/7 Support",
    link: "/chat",
  },
  {
    icon: CalendarDays,
    title: "Study Planner",
    description:
      "Create smart study schedules based on your subjects, goals, exams and available time.",
    tag: "Smart Planning",
    link: "/study-planner",
  },
  {
    icon: FileSearch,
    title: "Document Analysis",
    description:
      "Upload PDFs, notes and study material to get summaries, explanations and important topics.",
    tag: "AI Powered",
    link: "/chat",
  },
  {
    icon: GraduationCap,
    title: "Exam Preparation",
    description:
      "Practice mock tests, important questions and exam-focused topics to improve your preparation.",
    tag: "Exam Ready",
    link: "/exam-prep",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "Monitor your study time, scores, completed goals and overall learning performance.",
    tag: "Track Growth",
    link: "/progress",
  },
  {
    icon: MessageCircleQuestion,
    title: "Doubt Solver",
    description:
      "Get simple step-by-step explanations for difficult academic concepts and questions.",
    tag: "Instant Help",
    link: "/chat",
  },
];

function Modules() {
  return (
    <section className="modules-section">
      <div className="modules-container">

        {/* Section Header */}
        <motion.div
          className="modules-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-badge">
            <Sparkles size={15} />
            <span>Powerful AI Modules</span>
          </div>

          <h2>
            Everything You Need to
            <span> Learn Smarter</span>
          </h2>

          <p>
            EduNova AI brings all your learning tools together in one
            intelligent student platform.
          </p>
        </motion.div>

        {/* Modules Grid */}
        <div className="modules-grid">
          {modules.map((module, index) => {
            const Icon = module.icon;

            return (
              <motion.div
                className="module-card"
                key={module.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >
                <div className="module-top">
                  <div className="module-icon">
                    <Icon size={25} />
                  </div>

                  <span className="module-tag">
                    {module.tag}
                  </span>
                </div>

                <h3>{module.title}</h3>

                <p>{module.description}</p>

                <Link to={module.link} className="module-link">
                  Explore Module
                  <ArrowRight size={17} />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="modules-cta"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <h3>Ready to transform your learning?</h3>
            <p>
              Start your personalized AI-powered learning journey today.
            </p>
          </div>

          <Link to="/register" className="modules-cta-btn">
            Get Started
            <ArrowRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}

export default Modules;