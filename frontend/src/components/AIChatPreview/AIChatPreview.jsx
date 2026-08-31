import "./AIChatPreview.css";
import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Send,
  Mic,
  Paperclip,
  BrainCircuit,
  BookOpen,
  FileText,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

function AIChatPreview() {
  return (
    <section className="ai-preview">

      <div className="ai-preview-container">

        {/* ================= HEADER ================= */}

        <motion.div
          className="ai-preview-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >

          <div className="ai-preview-badge">
            <Sparkles size={15} />
            <span>Your AI Learning Companion</span>
          </div>

          <h2>
            Ask Anything.
            <span> Learn Smarter.</span>
          </h2>

          <p>
            Get instant explanations, study guidance and personalized
            academic support through your intelligent AI companion.
          </p>

        </motion.div>


        {/* ================= MAIN ================= */}

        <div className="ai-preview-content">

          {/* LEFT INFO */}

          <motion.div
            className="ai-preview-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span className="ai-small-label">
              <BrainCircuit size={16} />
              POWERED BY AI
            </span>

            <h3>
              Your personal
              <strong> AI study partner.</strong>
            </h3>

            <p>
              Whether you are stuck on a difficult concept, preparing for
              an exam or planning your study schedule, EduNova AI is ready
              to help.
            </p>


            <div className="ai-benefits">

              <div>
                <CheckCircle2 size={17} />
                <span>Simple concept explanations</span>
              </div>

              <div>
                <CheckCircle2 size={17} />
                <span>Personalized study assistance</span>
              </div>

              <div>
                <CheckCircle2 size={17} />
                <span>Document & PDF understanding</span>
              </div>

              <div>
                <CheckCircle2 size={17} />
                <span>Exam & placement preparation</span>
              </div>

            </div>


            <Link to="/chat" className="ai-start-btn">
              Start Chatting
              <ArrowRight size={18} />
            </Link>

          </motion.div>


          {/* CHAT WINDOW */}

          <motion.div
            className="chat-window"
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            {/* CHAT HEADER */}

            <div className="chat-header">

              <div className="chat-bot-profile">

                <div className="chat-bot-icon">
                  <Bot size={21} />
                </div>

                <div>
                  <h4>EduNova AI</h4>

                  <span>
                    <i></i>
                    Online • Ready to help
                  </span>
                </div>

              </div>

              <div className="chat-sparkle">
                <Sparkles size={18} />
              </div>

            </div>


            {/* CHAT BODY */}

            <div className="chat-body">

              {/* AI MESSAGE */}

              <div className="message ai-message">

                <div className="message-avatar">
                  <Bot size={15} />
                </div>

                <div className="message-bubble">
                  <p>
                    Hi! 👋 I'm your EduNova AI assistant.
                    What would you like to learn today?
                  </p>

                  <span>09:41 AM</span>
                </div>

              </div>


              {/* USER MESSAGE */}

              <div className="message user-message">

                <div className="message-bubble">
                  <p>
                    Can you explain the concept of Artificial Intelligence
                    in simple words?
                  </p>

                  <span>09:42 AM</span>
                </div>

              </div>


              {/* AI RESPONSE */}

              <div className="message ai-message">

                <div className="message-avatar">
                  <Bot size={15} />
                </div>

                <div className="message-bubble response">

                  <p>
                    Of course! 🤖
                  </p>

                  <p>
                    <strong>Artificial Intelligence (AI)</strong> means
                    teaching computers to perform tasks that normally
                    require human intelligence.
                  </p>

                  <div className="mini-topic">

                    <div>
                      <Lightbulb size={14} />
                    </div>

                    <span>
                      Think of AI as making a computer
                      <b> learn, think and solve problems.</b>
                    </span>

                  </div>

                  <span>09:42 AM</span>

                </div>

              </div>


              {/* TYPING */}

              <div className="typing">

                <div className="typing-avatar">
                  <Bot size={14} />
                </div>

                <div className="typing-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>

              </div>

            </div>


            {/* SUGGESTIONS */}

            <div className="chat-suggestions">

              <button>
                <BookOpen size={14} />
                Explain a topic
              </button>

              <button>
                <FileText size={14} />
                Analyze PDF
              </button>

            </div>


            {/* INPUT */}

            <div className="chat-input-area">

              <button className="input-icon">
                <Paperclip size={18} />
              </button>

              <div className="fake-input">
                Ask EduNova anything...
              </div>

              <button className="input-icon">
                <Mic size={18} />
              </button>

              <button className="send-btn">
                <Send size={17} />
              </button>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default AIChatPreview;