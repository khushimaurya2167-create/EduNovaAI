import "./AIChatPreview.css";
import { motion } from "framer-motion";
import { FaRobot, FaUser } from "react-icons/fa";

function AIChatPreview() {
  return (
    <section className="chat-preview">

      <motion.div
        className="chat-left"
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
      >

        <h2>Talk with EduNova AI</h2>

        <p>
          Ask study questions, generate notes, prepare for interviews,
          solve programming doubts and receive instant AI guidance.
        </p>

      </motion.div>

      <motion.div
        className="chat-box"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
      >

        <div className="bot-message">

          <FaRobot />

          <span>
            Hello Khushi 👋<br />
            How can I help you today?
          </span>

        </div>

        <div className="user-message">

          <span>
            Explain Binary Search Tree.
          </span>

          <FaUser />

        </div>

        <div className="bot-message">

          <FaRobot />

          <span>
            Sure! Binary Search Tree (BST) is a data structure where left child values are smaller and right child values are larger than the parent node.
          </span>

        </div>

      </motion.div>

    </section>
  );
}

export default AIChatPreview;