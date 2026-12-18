import { motion } from "framer-motion";
import {
  Users,
  BookOpen,
  BrainCircuit,
  GraduationCap,
} from "lucide-react";
import "./Statistics.css";

function Statistics() {
  const stats = [
    {
      icon: Users,
      number: "10K+",
      label: "Students",
      description: "Learning with EduNova",
    },
    {
      icon: BookOpen,
      number: "500+",
      label: "Study Resources",
      description: "Notes & learning materials",
    },
    {
      icon: BrainCircuit,
      number: "24/7",
      label: "AI Assistance",
      description: "Always ready to help",
    },
    {
      icon: GraduationCap,
      number: "95%",
      label: "Success Rate",
      description: "Better learning outcomes",
    },
  ];

  return (
    <section className="statistics">
      <div className="statistics-container">

        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <motion.div
              className="stat-card"
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -6,
              }}
            >
              <div className="stat-icon">
                <Icon size={23} strokeWidth={2} />
              </div>

              <div className="stat-content">
                <h3>{stat.number}</h3>

                <p className="stat-label">
                  {stat.label}
                </p>

                <span>
                  {stat.description}
                </span>
              </div>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}

export default Statistics;