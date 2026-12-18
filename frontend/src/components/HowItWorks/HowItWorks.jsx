import { motion } from "framer-motion";
import {
  MessageCircle,
  FileUp,
  BrainCircuit,
  Target,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import "./HowItWorks.css";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: MessageCircle,
      title: "Ask & Connect",
      description:
        "Ask questions, clear your doubts and communicate naturally with your personal AI learning assistant.",
      label: "Start Learning",
    },
    {
      number: "02",
      icon: FileUp,
      title: "Upload & Plan",
      description:
        "Upload your notes, PDFs or study material and create a personalized study plan based on your goals.",
      label: "Smart Planning",
    },
    {
      number: "03",
      icon: BrainCircuit,
      title: "Learn & Practice",
      description:
        "Understand difficult concepts with simple explanations and practice using AI-generated questions.",
      label: "AI Learning",
    },
    {
      number: "04",
      icon: Target,
      title: "Prepare & Improve",
      description:
        "Take mock tests, revise important topics and identify areas where you need more preparation.",
      label: "Exam Ready",
    },
    {
      number: "05",
      icon: BarChart3,
      title: "Track Your Growth",
      description:
        "Monitor your study time, performance, progress and achievements to continuously improve.",
      label: "Keep Growing",
    },
  ];

  return (
    <section className="how-section">
      <div className="how-container">

        {/* ================= HEADER ================= */}

        <motion.div
          className="how-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-badge how-badge">
            <Sparkles size={15} />
            Simple. Smart. Personalized.
          </div>

          <h2>
            How <span>EduNova AI</span> Works
          </h2>

          <p>
            From asking your first question to tracking your learning
            progress, EduNova AI guides you through every step of your
            academic journey.
          </p>
        </motion.div>

        {/* ================= STEPS ================= */}

        <div className="how-timeline">

          {/* Connecting Line */}
          <div className="timeline-line">
            <motion.div
              className="timeline-progress"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{
                duration: 2,
                ease: "easeInOut",
              }}
            ></motion.div>
          </div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isRight = index % 2 !== 0;

            return (
              <motion.div
                className={`how-step ${
                  isRight ? "step-right" : "step-left"
                }`}
                key={step.number}
                initial={{
                  opacity: 0,
                  x: isRight ? 50 : -50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.25,
                }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
              >

                {/* Content Card */}

                <div className="step-card">

                  <div className="step-card-top">
                    <span className="step-number">
                      {step.number}
                    </span>

                    <span className="step-label">
                      {step.label}
                    </span>
                  </div>

                  <div className="step-card-main">

                    <div className="step-icon">
                      <Icon size={25} />
                    </div>

                    <div>
                      <h3>{step.title}</h3>

                      <p>{step.description}</p>
                    </div>

                  </div>

                  <div className="step-arrow">
                    <ArrowRight size={17} />
                  </div>

                </div>

                {/* Center Node */}

                <motion.div
                  className="timeline-node"
                  whileInView={{
                    scale: [0.5, 1.15, 1],
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12 + 0.2,
                  }}
                >
                  <span>{index + 1}</span>
                </motion.div>

                {/* Empty side for alignment */}

                <div className="step-space"></div>

              </motion.div>
            );
          })}
        </div>

        {/* ================= BOTTOM MESSAGE ================= */}

        <motion.div
          className="how-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="how-bottom-icon">
            <BrainCircuit size={25} />
          </div>

          <div>
            <h3>
              One AI companion. Your complete learning journey.
            </h3>

            <p>
              Study smarter, stay consistent and achieve your goals
              with EduNova AI.
            </p>
          </div>

          <div className="how-bottom-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default HowItWorks;