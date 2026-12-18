
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Send,
  Mic,
  Paperclip,
  Sparkles,
  MessageCircle,
  Trash2,
  BookOpen,
  BrainCircuit,
  Clock3,
  Plus,
  Copy,
  Check,
  Menu,
  X,
} from "lucide-react";

import { chatWithAI } from "../services/api";
import "./AIChat.css";

function AIChat() {
  const [message, setMessage] = useState("");
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const initialMessage = {
    id: 1,
    sender: "ai",
    text: "Hello! 👋 I'm EduNova AI. I'm here to help you with your studies, exams, assignments, coding and placement preparation. What would you like to learn today?",
    time: "Now",
  };

  const [messages, setMessages] = useState([initialMessage]);

  const suggestions = [
    {
      icon: BookOpen,
      title: "Explain a topic",
      text: "Explain Data Structures in simple words",
    },
    {
      icon: BrainCircuit,
      title: "Exam preparation",
      text: "Give me important questions for my exam",
    },
    {
      icon: Sparkles,
      title: "Create study plan",
      text: "Create a study plan for today",
    },
    {
      icon: MessageCircle,
      title: "Practice interview",
      text: "Start a mock interview with me",
    },
  ];

  // Send message to Gemini AI
  const sendMessage = async (text = message) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage || isTyping) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmedMessage,
      time: "Now",
    };

    // Previous conversation only, excluding current message
    const history = messages
      .filter((msg) => msg.sender === "user" || msg.sender === "ai")
      .slice(-12)
      .map((msg) => ({
        sender: msg.sender,
        text: msg.text,
      }));

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    try {
      const data = await chatWithAI(trimmedMessage, history);

      if (!data || !data.success || !data.reply) {
        throw new Error(
          data?.message || "EduNova AI could not generate a response."
        );
      }

      const aiMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text: data.reply,
        time: "Now",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text:
          error.message ||
          "Unable to connect to EduNova AI. Please try again.",
        time: "Now",
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  // Form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  // New conversation
  const clearChat = () => {
    if (isTyping) return;

    setMessages([
      {
        ...initialMessage,
        id: Date.now(),
        text: "New conversation started! 👋 What would you like to learn today?",
      },
    ]);

    setMessage("");
    setCopiedId(null);
    setMobileSidebar(false);
  };

  // Copy AI response
  const handleCopy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);

      setTimeout(() => {
        setCopiedId((current) => current === id ? null : current);
      }, 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="ai-chat-page">

      {/* Mobile Overlay */}
      {mobileSidebar && (
        <div
          className="chat-overlay"
          onClick={() => setMobileSidebar(false)}
        />
      )}

      {/* Chat Sidebar */}
      <aside className={`chat-sidebar ${mobileSidebar ? "open" : ""}`}>

        <div className="chat-sidebar-header">
          <div className="chat-brand">
            <div className="chat-brand-icon">
              <Bot size={22} />
            </div>

            <div>
              <h2>EduNova<span>AI</span></h2>
              <p>AI Assistant</p>
            </div>
          </div>

          <button
            className="close-mobile"
            onClick={() => setMobileSidebar(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <button
          className="new-chat-btn"
          onClick={clearChat}
          disabled={isTyping}
        >
          <Plus size={18} />
          New Conversation
        </button>

        <div className="chat-history">

          <div className="history-title">
            <span>Recent Conversations</span>
            <Clock3 size={15} />
          </div>

          <p className="history-empty">
            Your saved conversations will appear here.
          </p>

        </div>

        <div className="chat-sidebar-bottom">

          <div className="ai-status">
            <div className="status-dot"></div>

            <div>
              <strong>EduNova AI</strong>
              <span>Gemini AI Assistant</span>
            </div>
          </div>

          <button
            className="clear-chat-btn"
            onClick={clearChat}
            disabled={isTyping}
          >
            <Trash2 size={16} />
            Clear Current Chat
          </button>

        </div>

      </aside>

      {/* Main Chat */}
      <main className="chat-main">

        {/* Top Header */}
        <header className="chat-header">

          <div className="chat-header-left">

            <button
              className="mobile-menu-btn"
              onClick={() => setMobileSidebar(true)}
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div className="header-ai-icon">
              <Bot size={24} />
              <span></span>
            </div>

            <div>
              <h1>EduNova AI Assistant</h1>
              <p>
                <span className="online-dot"></span>
                AI Assistant • Ready to help
              </p>
            </div>

          </div>

          <button
            className="header-clear"
            onClick={clearChat}
            disabled={isTyping}
            title="Clear chat"
          >
            <Trash2 size={18} />
          </button>

        </header>

        {/* Messages Area */}
        <div className="messages-container">

          <div className="welcome-section">

            <motion.div
              className="welcome-ai"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Bot size={38} />
            </motion.div>

            <h2>How can I help you today?</h2>

            <p>
              Ask me anything about your studies, exams,
              coding or placement preparation.
            </p>

          </div>

          {/* Messages */}
          <div className="messages-list">

            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                className={`message-row ${msg.sender}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >

                {msg.sender === "ai" && (
                  <div className="message-avatar ai-avatar">
                    <Bot size={18} />
                  </div>
                )}

                <div className="message-content">

                  <div className="message-name">
                    {msg.sender === "ai" ? "EduNova AI" : "You"}
                  </div>

                  <div className="message-bubble">
                    {msg.text}
                  </div>

                  <div className="message-time">
                    {msg.time}

                    {msg.sender === "ai" && (
                      <div className="message-actions">
                        <button
                          type="button"
                          title="Copy response"
                          aria-label="Copy response"
                          onClick={() => handleCopy(msg.text, msg.id)}
                        >
                          {copiedId === msg.id ? (
                            <Check size={13} />
                          ) : (
                            <Copy size={13} />
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                </div>

              </motion.div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                className="message-row ai"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >

                <div className="message-avatar ai-avatar">
                  <Bot size={18} />
                </div>

                <div className="message-content">

                  <div className="message-name">
                    EduNova AI
                  </div>

                  <div className="typing-bubble">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </div>

              </motion.div>
            )}

          </div>

          {/* Suggestions */}
          <div className="suggestions-section">

            <div className="suggestions-title">
              <Sparkles size={15} />
              Try asking me
            </div>

            <div className="suggestions-grid">

              {suggestions.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.button
                    key={index}
                    className="suggestion-card"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => sendMessage(item.text)}
                    disabled={isTyping}
                  >

                    <div className="suggestion-icon">
                      <Icon size={18} />
                    </div>

                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>

                  </motion.button>
                );
              })}

            </div>

          </div>

        </div>

        {/* Input Area */}
        <div className="chat-input-area">

          <form
            className="chat-input-wrapper"
            onSubmit={handleSubmit}
          >

            <button
              type="button"
              className="input-icon-btn"
              title="File attachment coming soon"
              disabled
            >
              <Paperclip size={19} />
            </button>

            <input
              type="text"
              placeholder="Ask EduNova AI anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isTyping}
              maxLength={4000}
            />

            <button
              type="button"
              className="input-icon-btn mic-btn"
              title="Voice input coming soon"
              disabled
            >
              <Mic size={19} />
            </button>

            <button
              type="submit"
              className="send-btn"
              disabled={!message.trim() || isTyping}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>

          </form>

          <p className="input-disclaimer">
            EduNova AI can make mistakes. Always verify important information.
          </p>

        </div>

      </main>

    </div>
  );
}

export default AIChat;
