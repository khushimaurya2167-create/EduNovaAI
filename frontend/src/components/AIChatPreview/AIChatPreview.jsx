import { motion } from "framer-motion";
import {
Bot,
Sparkles,
Send,
User,
BookOpen,
BrainCircuit,
ArrowRight,
CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./AIChatPreview.css";

function AIChatPreview() {
return ( <section className="ai-preview-section"> <div className="ai-preview-container">

```
    {/* Left Content */}
    <motion.div
      className="ai-preview-content"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="ai-preview-badge">
        <Sparkles size={15} />
        <span>Meet Your AI Study Companion</span>
      </div>

      <h2>
        Your Personal AI Tutor,
        <span> Always Ready to Help.</span>
      </h2>

      <p>
        EduNova AI understands your learning needs and gives you
        personalized explanations, study guidance and instant doubt
        solving whenever you need it.
      </p>

      <div className="ai-preview-points">
        <div>
          <CheckCircle2 size={18} />
          <span>Simple & personalized explanations</span>
        </div>

        <div>
          <CheckCircle2 size={18} />
          <span>Instant answers to your doubts</span>
        </div>

        <div>
          <CheckCircle2 size={18} />
          <span>Available 24/7 for your learning</span>
        </div>
      </div>

      <Link to="/chat" className="ai-preview-btn">
        Try AI Assistant
        <ArrowRight size={18} />
      </Link>
    </motion.div>

    {/* Chat Preview */}
    <motion.div
      className="ai-chat-window"
      initial={{ opacity: 0, x: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >

      {/* Chat Header */}
      <div className="chat-preview-header">
        <div className="chat-ai-profile">
          <div className="chat-ai-avatar">
            <Bot size={21} />
          </div>

          <div>
            <h4>EduNova AI</h4>
            <span>
              <i></i> Online & Ready
            </span>
          </div>
        </div>

        <Sparkles size={19} />
      </div>

      {/* Chat Body */}
      <div className="chat-preview-body">

        <div className="chat-date">
          <span>Today</span>
        </div>

        {/* User Message */}
        <motion.div
          className="chat-message user-message"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="message-avatar user-avatar">
            <User size={15} />
          </div>

          <div className="message-bubble">
            Can you explain normalization in DBMS?
          </div>
        </motion.div>

        {/* AI Message */}
        <motion.div
          className="chat-message ai-message"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <div className="message-avatar ai-avatar">
            <Bot size={15} />
          </div>

          <div className="message-bubble">
            <strong>Sure! 😊</strong>
            <br />
            Normalization is a database design technique used to
            organize data and reduce data redundancy.
            <br />
            <br />
            <b>For example:</b>
            <br />
            1NF → Removes repeating groups
            <br />
            2NF → Removes partial dependency
            <br />
            3NF → Removes transitive dependency
          </div>
        </motion.div>

        {/* Suggestion Cards */}
        <div className="chat-suggestions">
          <button>
            <BookOpen size={14} />
            Explain simply
          </button>

          <button>
            <BrainCircuit size={14} />
            Give examples
          </button>
        </div>
      </div>

      {/* Chat Input */}
      <div className="chat-preview-input">
        <span>Ask EduNova anything...</span>

        <button>
          <Send size={16} />
        </button>
      </div>

    </motion.div>
  </div>
</section>

);
}

export default AIChatPreview;
