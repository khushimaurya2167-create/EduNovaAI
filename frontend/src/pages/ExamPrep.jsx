import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  Flame,
  GraduationCap,
  Play,
  Target,
  Trophy,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";

import "./ExamPrep.css";

function ExamPrep() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Overview");
  const [showTestModal, setShowTestModal] = useState(false);

  const [subjects, setSubjects] = useState([
    {
      name: "Data Structures",
      progress: 82,
      topics: "18 / 22 topics",
      color: "green",
    },
    {
      name: "Database Management",
      progress: 68,
      topics: "15 / 22 topics",
      color: "blue",
    },
    {
      name: "Computer Networks",
      progress: 54,
      topics: "12 / 22 topics",
      color: "purple",
    },
    {
      name: "Operating System",
      progress: 76,
      topics: "17 / 22 topics",
      color: "orange",
    },
  ]);

  const mockTests = [
    {
      title: "Data Structures Mock Test",
      questions: 30,
      duration: "30 min",
      difficulty: "Medium",
      score: "82%",
    },
    {
      title: "DBMS Practice Test",
      questions: 25,
      duration: "25 min",
      difficulty: "Easy",
      score: "76%",
    },
    {
      title: "Computer Networks Test",
      questions: 30,
      duration: "30 min",
      difficulty: "Hard",
      score: "68%",
    },
  ];

  const topics = [
    {
      title: "Trees & Graphs",
      subject: "Data Structures",
      progress: 85,
      icon: "🌳",
    },
    {
      title: "Normalization",
      subject: "DBMS",
      progress: 70,
      icon: "🗄️",
    },
    {
      title: "TCP/IP Model",
      subject: "Computer Networks",
      progress: 62,
      icon: "🌐",
    },
    {
      title: "Process Scheduling",
      subject: "Operating System",
      progress: 78,
      icon: "⚙️",
    },
  ];

  const updateSubjectProgress = (index) => {
    setSubjects((currentSubjects) =>
      currentSubjects.map((subject, i) =>
        i === index
          ? {
              ...subject,
              progress: Math.min(subject.progress + 5, 100),
            }
          : subject
      )
    );
  };

  return (
    <div className="exam-page">
      {/* SIDEBAR */}
      <aside className="exam-sidebar">
        <div className="exam-brand">
          <div className="exam-brand-icon">
            <BrainCircuit size={25} />
          </div>

          <div>
            <h2>
              EduNova<span>AI</span>
            </h2>
            <p>Student Assistant</p>
          </div>
        </div>

        <div className="exam-sidebar-section">
          <p className="exam-menu-title">MAIN MENU</p>

          <button
            className="exam-side-item"
            onClick={() => navigate("/dashboard")}
          >
            <BarChart3 size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className="exam-side-item"
            onClick={() => navigate("/chat")}
          >
            <BrainCircuit size={19} />
            <span>AI Assistant</span>
          </button>

          <button
            className="exam-side-item"
            onClick={() => navigate("/study-planner")}
          >
            <BookOpen size={19} />
            <span>Study Planner</span>
          </button>

          <button className="exam-side-item active">
            <GraduationCap size={19} />
            <span>Exam Preparation</span>
          </button>

          <button
            className="exam-side-item"
            onClick={() => navigate("/progress")}
          >
            <TrendingUp size={19} />
            <span>My Progress</span>
          </button>
        </div>

        <div className="exam-sidebar-section account-section">
          <p className="exam-menu-title">ACCOUNT</p>

          <button
            className="exam-side-item"
            onClick={() => navigate("/profile")}
          >
            <Award size={19} />
            <span>My Profile</span>
          </button>

          <button
            className="exam-side-item"
            onClick={() => navigate("/settings")}
          >
            <Target size={19} />
            <span>Settings</span>
          </button>
        </div>

        <div className="exam-help-card">
          <div className="help-icon">
            <BrainCircuit size={22} />
          </div>

          <h4>Need Help?</h4>

          <p>
            Ask EduNova AI anything about your exam preparation.
          </p>

          <button onClick={() => navigate("/chat")}>
            Ask AI
            <ChevronRight size={15} />
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="exam-main">
        {/* TOPBAR */}
        <header className="exam-topbar">
          <div>
            <button
              className="back-dashboard"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft size={17} />
              Dashboard
            </button>

            <h1>Exam Preparation</h1>

            <p>
              Prepare smarter, practice better and achieve your goals.
            </p>
          </div>

          <div className="exam-top-actions">
            <div className="streak-badge">
              <Flame size={17} />
              <span>7 Day Streak</span>
            </div>

            <div className="exam-avatar">K</div>
          </div>
        </header>

        {/* EXAM HERO */}
        <section className="exam-hero">
          <div className="exam-hero-content">
            <div className="exam-hero-icon">
              <GraduationCap size={30} />
            </div>

            <div>
              <span className="exam-label">UPCOMING EXAM</span>

              <h2>Semester Examination</h2>

              <p>
                Your preparation is going well. Keep practicing
                consistently to reach your target.
              </p>
            </div>
          </div>

          <div className="countdown">
            <span>EXAM STARTS IN</span>

            <div className="countdown-boxes">
              <div>
                <strong>18</strong>
                <small>Days</small>
              </div>

              <div>
                <strong>06</strong>
                <small>Hours</small>
              </div>

              <div>
                <strong>42</strong>
                <small>Min</small>
              </div>
            </div>
          </div>
        </section>

        {/* TABS */}
        <div className="exam-tabs">
          {["Overview", "Mock Tests", "Important Topics"].map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === "Overview" && (
          <>
            {/* STATS */}
            <section className="exam-stats">
              <div className="exam-stat-card">
                <div className="stat-icon green">
                  <Target size={21} />
                </div>

                <div>
                  <span>Overall Preparation</span>
                  <h3>74%</h3>
                  <small>+8% this week</small>
                </div>
              </div>

              <div className="exam-stat-card">
                <div className="stat-icon blue">
                  <FileText size={21} />
                </div>

                <div>
                  <span>Mock Tests</span>
                  <h3>12</h3>
                  <small>3 completed this week</small>
                </div>
              </div>

              <div className="exam-stat-card">
                <div className="stat-icon purple">
                  <Trophy size={21} />
                </div>

                <div>
                  <span>Average Score</span>
                  <h3>82%</h3>
                  <small>Excellent performance</small>
                </div>
              </div>

              <div className="exam-stat-card">
                <div className="stat-icon orange">
                  <Clock3 size={21} />
                </div>

                <div>
                  <span>Study Time</span>
                  <h3>36h</h3>
                  <small>This month</small>
                </div>
              </div>
            </section>

            {/* MAIN GRID */}
            <section className="exam-grid">
              {/* SUBJECT PROGRESS */}
              <div className="exam-card subject-card">
                <div className="card-heading">
                  <div>
                    <h2>Subject Preparation</h2>
                    <p>Track your preparation subject-wise.</p>
                  </div>

                  <BookOpen size={21} />
                </div>

                <div className="subject-list">
                  {subjects.map((subject, index) => (
                    <div className="subject-item" key={subject.name}>
                      <div className="subject-top">
                        <div>
                          <h4>{subject.name}</h4>
                          <span>{subject.topics}</span>
                        </div>

                        <strong>{subject.progress}%</strong>
                      </div>

                      <div className="progress-track">
                        <div
                          className={`progress-fill ${subject.color}`}
                          style={{
                            width: `${subject.progress}%`,
                          }}
                        ></div>
                      </div>

                      <button
                        className="continue-btn"
                        onClick={() => updateSubjectProgress(index)}
                      >
                        Continue
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI RECOMMENDATION */}
              <div className="exam-card ai-exam-card">
                <div className="ai-card-top">
                  <div className="ai-round-icon">
                    <BrainCircuit size={24} />
                  </div>

                  <span>AI RECOMMENDATION</span>
                </div>

                <h2>Focus on Computer Networks</h2>

                <p>
                  Based on your recent performance, you should spend
                  more time revising TCP/IP, routing and network
                  protocols.
                </p>

                <div className="recommendation-box">
                  <div>
                    <Zap size={18} />
                  </div>

                  <span>
                    Recommended study time
                    <strong>45 minutes</strong>
                  </span>
                </div>

                <button
                  className="ai-start-btn"
                  onClick={() => navigate("/chat")}
                >
                  Ask AI for Study Plan
                  <ChevronRight size={17} />
                </button>
              </div>
            </section>

            {/* DAILY TARGET */}
            <section className="daily-target-card">
              <div className="target-left">
                <div className="target-icon">
                  <Target size={24} />
                </div>

                <div>
                  <span>TODAY'S TARGET</span>
                  <h2>Complete 2 Practice Tests</h2>
                  <p>
                    Keep your momentum going and maintain your streak.
                  </p>
                </div>
              </div>

              <div className="target-progress">
                <div className="target-circle">
                  <strong>1/2</strong>
                  <span>Tests</span>
                </div>

                <button onClick={() => setShowTestModal(true)}>
                  Continue
                  <Play size={15} />
                </button>
              </div>
            </section>
          </>
        )}

        {/* MOCK TESTS */}
        {activeTab === "Mock Tests" && (
          <section className="tab-content">
            <div className="section-title">
              <div>
                <h2>Mock Tests</h2>
                <p>Test your knowledge under exam conditions.</p>
              </div>

              <button
                className="primary-test-btn"
                onClick={() => setShowTestModal(true)}
              >
                <Play size={16} />
                Start New Test
              </button>
            </div>

            <div className="mock-test-grid">
              {mockTests.map((test) => (
                <div className="mock-test-card" key={test.title}>
                  <div className="mock-icon">
                    <FileText size={23} />
                  </div>

                  <span className="test-difficulty">
                    {test.difficulty}
                  </span>

                  <h3>{test.title}</h3>

                  <div className="test-info">
                    <span>
                      <FileText size={15} />
                      {test.questions} Questions
                    </span>

                    <span>
                      <Clock3 size={15} />
                      {test.duration}
                    </span>
                  </div>

                  <div className="test-score">
                    <span>Previous Score</span>
                    <strong>{test.score}</strong>
                  </div>

                  <button
                    onClick={() => setShowTestModal(true)}
                    className="test-btn"
                  >
                    Start Test
                    <Play size={15} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* IMPORTANT TOPICS */}
        {activeTab === "Important Topics" && (
          <section className="tab-content">
            <div className="section-title">
              <div>
                <h2>Important Topics</h2>
                <p>Topics recommended for your upcoming exam.</p>
              </div>
            </div>

            <div className="topics-grid">
              {topics.map((topic) => (
                <div className="important-topic" key={topic.title}>
                  <div className="topic-emoji">{topic.icon}</div>

                  <div className="topic-content">
                    <span>{topic.subject}</span>
                    <h3>{topic.title}</h3>

                    <div className="topic-progress">
                      <div>
                        <div
                          style={{
                            width: `${topic.progress}%`,
                          }}
                        ></div>
                      </div>

                      <strong>{topic.progress}%</strong>
                    </div>
                  </div>

                  <CheckCircle2
                    size={20}
                    className={
                      topic.progress >= 75
                        ? "topic-complete"
                        : "topic-pending"
                    }
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* TEST MODAL */}
      {showTestModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowTestModal(false)}
        >
          <div
            className="test-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowTestModal(false)}
            >
              <X size={19} />
            </button>

            <div className="modal-icon">
              <BrainCircuit size={28} />
            </div>

            <h2>Start Mock Test</h2>

            <p>
              Your mock test environment is ready. Choose a subject
              and start practicing.
            </p>

            <select defaultValue="Data Structures">
              <option>Data Structures</option>
              <option>Database Management</option>
              <option>Computer Networks</option>
              <option>Operating System</option>
            </select>

            <div className="modal-details">
              <div>
                <FileText size={17} />
                <span>30 Questions</span>
              </div>

              <div>
                <Clock3 size={17} />
                <span>30 Minutes</span>
              </div>
            </div>

            <button
              className="begin-test-btn"
              onClick={() => {
                setShowTestModal(false);
                alert("Mock test started!");
              }}
            >
              Begin Test
              <Play size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExamPrep;