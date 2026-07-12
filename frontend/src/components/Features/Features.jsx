import "./Features.css";
import { FaRobot, FaBookOpen, FaChartLine, FaBrain } from "react-icons/fa";
import { motion } from "framer-motion";

function Features() {

  const features = [
    {
      icon: <FaRobot />,
      title: "AI Chat Assistant",
      desc: "Ask doubts anytime and get instant AI-powered answers."
    },
    {
      icon: <FaBookOpen />,
      title: "Smart Study Planner",
      desc: "Automatically create personalized study schedules."
    },
    {
      icon: <FaChartLine />,
      title: "Progress Tracking",
      desc: "Visual dashboards to monitor your learning journey."
    },
    {
      icon: <FaBrain />,
      title: "Exam Preparation",
      desc: "AI-generated quizzes, notes and revision plans."
    }
  ];

  return (

    <section className="features">

      <div className="section-title">

        <h2>Powerful AI Features</h2>

        <p>
          Everything you need to study smarter with EduNova AI.
        </p>

      </div>

      <div className="feature-grid">

        {features.map((item, index) => (

          <motion.div

            className="feature-card"

            key={index}

            initial={{ opacity: 0, y: 50 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: .7, delay: index * .2 }}

            viewport={{ once: true }}

            whileHover={{
              scale: 1.05,
              y: -12
            }}

          >

            <div className="feature-icon">

              {item.icon}

            </div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>

          </motion.div>

        ))}

      </div>

    </section>

  );

}

export default Features;