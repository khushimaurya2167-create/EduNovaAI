import "./HowItWorks.css";
import { motion } from "framer-motion";
import {
  UserPlus,
  Upload,
  BrainCircuit,
  GraduationCap,
  BarChart3,
  ArrowDown,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Profile",
    description:
      "Tell EduNova about your course, subjects, goals and learning preferences.",
    points: [
      "Student profile",
      "Academic goals",
      "Learning preferences",
    ],
  },
  {
    number: "02",
    icon: Upload,
    title: "Add Your Study Material",
    description:
      "Upload your notes, PDFs, PPTs or other academic documents for AI-powered analysis.",
    points: [
      "PDF & PPT support",
      "Document analysis",
      "Study material organization",
    ],
  },
  {
    number: "03",
    icon: BrainCircuit,
    title: "AI Understands Your Needs",
    description:
      "EduNova analyzes your learning requirements and creates intelligent recommendations.",
    points: [
      "AI analysis",
      "Personalized recommendations",
      "Smart insights",
    ],
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Learn & Prepare",
    description:
      "Study with AI explanations, personalized plans, quizzes, exam preparation and placement support.",
    points: [
      "AI explanations",
      "Exam preparation",
      "Placement practice",
    ],
  },
  {
    number: "05",
    icon: BarChart3,
    title: "Track Your Progress",
    description:
      "Monitor your performance, study consistency and improvement through meaningful insights.",
    points: [
      "Performance tracking",
      "Focus insights",
      "Growth reports",
    ],
  },
];

function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">

      <div className="how-container">

        {/* ================= HEADER ================= */}

        <motion.div
          className="how-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="how-badge">
            <Sparkles size={16} />
            <span>Simple. Intelligent. Personalized.</span>
          </div>

          <h2>
            How <span>EduNova AI</span> Works
          </h2>

          <p>
            From understanding your learning needs to tracking your growth,
            EduNova guides you through a smarter student journey.
          </p>

        </motion.div>


        {/* ================= STEPS ================= */}

        <div className="steps-wrapper">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <div className="step-row" key={step.number}>

                {/* Timeline */}

                <div className="timeline">

                  <motion.div
                    className="timeline-number"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                    }}
                  >
                    {step.number}
                  </motion.div>

                  {index !== steps.length - 1 && (
                    <div className="timeline-line" />
                  )}

                </div>


                {/* Card */}

                <motion.div
                  className="step-card"
                  initial={{
                    opacity: 0,
                    x: index % 2 === 0 ? 40 : -40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    margin: "-70px",
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -5,
                  }}
                >

                  <div className="step-icon">
                    <Icon size={25} />
                  </div>


                  <div className="step-content">

                    <span className="step-label">
                      STEP {step.number}
                    </span>

                    <h3>
                      {step.title}
                    </h3>

                    <p>
                      {step.description}
                    </p>


                    <div className="step-points">

                      {step.points.map((point) => (
                        <span key={point}>
                          <CheckCircle2 size={14} />
                          {point}
                        </span>
                      ))}

                    </div>

                  </div>

                </motion.div>

              </div>
            );
          })}

        </div>


        {/* ================= BOTTOM MESSAGE ================= */}

        <motion.div
          className="how-bottom"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="how-bottom-icon">
            <BrainCircuit size={24} />
          </div>

          <div>
            <strong>
              Your learning journey becomes smarter every day.
            </strong>

            <p>
              EduNova continuously helps you learn, prepare and improve.
            </p>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default HowItWorks;