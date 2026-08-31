import "./Statistics.css";
import { motion } from "framer-motion";
import {
  Users,
  Brain,
  BookOpen,
  Target,
  TrendingUp,
} from "lucide-react";

const statistics = [
  {
    icon: Users,
    value: "10K+",
    label: "Students",
    description: "Learning with EduNova",
  },
  {
    icon: Brain,
    value: "50K+",
    label: "AI Sessions",
    description: "Smart conversations",
  },
  {
    icon: BookOpen,
    value: "1K+",
    label: "Study Resources",
    description: "Notes, PDFs & more",
  },
  {
    icon: Target,
    value: "95%",
    label: "Learning Focus",
    description: "Better study experience",
  },
];

function Statistics() {
  return (
    <section className="statistics">

      <div className="statistics-container">

        {/* Heading */}
        <motion.div
          className="statistics-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="statistics-title">
            <TrendingUp size={20} />
            <span>EduNova Impact</span>
          </div>

          <h2>
            Smarter Learning Starts
            <span> With AI</span>
          </h2>

          <p>
            Everything students need to learn, prepare and grow —
            powered by intelligent technology.
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="statistics-grid">

          {statistics.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                className="stat-card"
                key={item.label}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8 }}
              >

                <div className="stat-icon">
                  <Icon size={23} />
                </div>

                <div className="stat-content">
                  <h3>{item.value}</h3>

                  <h4>{item.label}</h4>

                  <p>{item.description}</p>
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Statistics;