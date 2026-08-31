import "./Features.css";
import { motion } from "framer-motion";
import {
  Brain,
  CalendarCheck,
  FileText,
  BriefcaseBusiness,
  MessageCircle,
  Eye,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Learning Assistant",
    description:
      "Understand difficult concepts with simple, personalized AI explanations whenever you need help.",
    tag: "Smart Learning",
  },
  {
    icon: CalendarCheck,
    title: "Smart Study Planner",
    description:
      "Create personalized study schedules based on your subjects, goals, exams and available time.",
    tag: "Plan Better",
  },
  {
    icon: FileText,
    title: "AI Exam Preparation",
    description:
      "Prepare smarter with notes, important questions, practice tests and AI-powered revision support.",
    tag: "Exam Ready",
  },
  {
    icon: BriefcaseBusiness,
    title: "Placement Preparation",
    description:
      "Improve your placement readiness with aptitude practice, interview preparation and resume guidance.",
    tag: "Career Growth",
  },
  {
    icon: MessageCircle,
    title: "AI Voice & Chat",
    description:
      "Talk to EduNova naturally through AI chat and voice interaction for a more engaging learning experience.",
    tag: "AI Companion",
  },
  {
    icon: Eye,
    title: "Focus Monitoring",
    description:
      "Monitor learning engagement and focus levels to build better study habits and improve productivity.",
    tag: "Stay Focused",
  },
];

function Features() {
  return (
    <section className="features" id="features">

      <div className="features-container">

        {/* ================= HEADER ================= */}

        <motion.div
          className="features-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="features-badge">
            <Sparkles size={16} />
            <span>Powerful AI Features</span>
          </div>

          <h2>
            Everything You Need
            <br />
            <span>To Learn & Grow</span>
          </h2>

          <p>
            EduNova AI brings learning, exam preparation, productivity
            and career development together in one intelligent platform.
          </p>

        </motion.div>


        {/* ================= FEATURE GRID ================= */}

        <div className="features-grid">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <motion.div
                className="feature-card"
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
                  margin: "-60px",
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                }}
              >

                {/* Number */}

                <div className="feature-number">
                  0{index + 1}
                </div>


                {/* Icon */}

                <div className="feature-icon">

                  <Icon size={25} />

                </div>


                {/* Content */}

                <div className="feature-content">

                  <span className="feature-tag">
                    {feature.tag}
                  </span>

                  <h3>
                    {feature.title}
                  </h3>

                  <p>
                    {feature.description}
                  </p>

                </div>


                {/* Arrow */}

                <div className="feature-arrow">

                  <ArrowUpRight size={20} />

                </div>

              </motion.div>
            );
          })}

        </div>


        {/* ================= BOTTOM CTA ================= */}

        <motion.div
          className="features-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div>

            <strong>
              One AI. Many possibilities.
            </strong>

            <span>
              Your complete intelligent student companion.
            </span>

          </div>

          <a href="#how-it-works">
            See How It Works
            <ArrowUpRight size={17} />
          </a>

        </motion.div>

      </div>

    </section>
  );
}

export default Features;