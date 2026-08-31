import "./Modules.css";
import { motion } from "framer-motion";
import {
  GraduationCap,
  ClipboardCheck,
  CalendarDays,
  Briefcase,
  MessageSquareText,
  LineChart,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const modules = [
  {
    icon: GraduationCap,
    number: "01",
    title: "Smart Learning",
    description:
      "Learn complex academic concepts through simple explanations, examples and interactive AI assistance.",
    features: ["Concept Explanation", "AI Notes", "Document Analysis"],
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Exam Preparation",
    description:
      "Prepare for examinations with personalized revision, important questions, quizzes and practice tests.",
    features: ["Mock Tests", "Important Questions", "Revision"],
  },
  {
    icon: CalendarDays,
    number: "03",
    title: "Study Planner",
    description:
      "Build a personalized study routine that adapts to your subjects, deadlines and learning goals.",
    features: ["Daily Schedule", "Goal Tracking", "Smart Reminders"],
  },
  {
    icon: Briefcase,
    number: "04",
    title: "Placement Preparation",
    description:
      "Get ready for your career with aptitude practice, interview preparation and resume improvement.",
    features: ["Aptitude", "Mock Interview", "Resume Guidance"],
  },
  {
    icon: MessageSquareText,
    number: "05",
    title: "AI Companion",
    description:
      "Interact with your AI student companion through natural conversations for instant academic support.",
    features: ["AI Chat", "Voice Interaction", "24×7 Support"],
  },
  {
    icon: LineChart,
    number: "06",
    title: "Progress Tracking",
    description:
      "Understand your learning journey through progress insights, performance reports and personalized feedback.",
    features: ["Performance", "Focus Report", "Growth Insights"],
  },
];

function Modules() {
  return (
   <section id="modules" className="modules">

      <div className="modules-container">

        {/* Header */}
        <motion.div
          className="modules-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="modules-badge">
            <Sparkles size={16} />
            <span>One Platform. Multiple Possibilities.</span>
          </div>

          <h2>
            Explore Your
            <span> Learning Modules</span>
          </h2>

          <p>
            From academics to career preparation, EduNova AI gives you
            intelligent tools designed for every stage of your student journey.
          </p>

        </motion.div>


        {/* Modules Grid */}
        <div className="modules-grid">

          {modules.map((module, index) => {

            const Icon = module.icon;

            return (
              <motion.div
                className="module-card"
                key={module.number}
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
                  margin: "-50px",
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -7,
                }}
              >

                {/* Top */}
                <div className="module-top">

                  <div className="module-icon">
                    <Icon size={24} />
                  </div>

                  <span className="module-number">
                    {module.number}
                  </span>

                </div>


                {/* Content */}
                <div className="module-content">

                  <h3>
                    {module.title}
                  </h3>

                  <p>
                    {module.description}
                  </p>

                </div>


                {/* Features */}
                <div className="module-features">

                  {module.features.map((feature) => (
                    <span key={feature}>
                      ✓ {feature}
                    </span>
                  ))}

                </div>


                {/* Arrow */}
                <div className="module-arrow">
                  <ArrowUpRight size={18} />
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Modules;