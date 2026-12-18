import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Bot,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  User,
  Settings,
  LogOut,
  Bell,
  Search,
  Clock3,
  Target,
  Trophy,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Circle,
  Sparkles,
  CalendarDays,
  ChevronRight,
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Data Structures",
      topic: "Trees & Graphs",
      time: "45 min",
      completed: true,
    },
    {
      id: 2,
      title: "Database Management",
      topic: "Normalization",
      time: "40 min",
      completed: false,
    },
    {
      id: 3,
      title: "Computer Networks",
      topic: "OSI Model",
      time: "35 min",
      completed: false,
    },
    {
      id: 4,
      title: "Software Engineering",
      topic: "SDLC Models",
      time: "30 min",
      completed: false,
    },
  ]);

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const taskProgress = Math.round(
    (completedTasks / tasks.length) * 100
  );

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      name: "AI Assistant",
      icon: Bot,
      path: "/chat",
    },
    {
      name: "Study Planner",
      icon: BookOpen,
      path: "/study-planner",
    },
    {
      name: "Exam Preparation",
      icon: ClipboardCheck,
      path: "/exam-prep",
    },
    {
      name: "My Progress",
      icon: BarChart3,
      path: "/progress",
    },
  ];

  const accountItems = [
    {
      name: "My Profile",
      icon: User,
      path: "/profile",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/settings",
    },
  ];

  const handleNavigation = (item) => {
    setActiveMenu(item.name);
    navigate(item.path);
  };

  return (
    <div className="dashboard-layout">

      {/* ================= SIDEBAR ================= */}

      <aside className="dashboard-sidebar">

        <div className="dashboard-logo">
          <div className="logo-box">
            <Bot size={25} />
          </div>

          <div>
            <h2>EduNova<span>AI</span></h2>
            <p>Student Assistant</p>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-title">MAIN MENU</p>

          <div className="sidebar-menu">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`sidebar-item ${
                    activeMenu === item.name ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="sidebar-section account-section">
          <p className="sidebar-title">ACCOUNT</p>

          <div className="sidebar-menu">
            {accountItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`sidebar-item ${
                    activeMenu === item.name ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}

            <button
              className="sidebar-item logout-sidebar"
              onClick={() => navigate("/login")}
            >
              <LogOut size={19} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Sidebar Bottom */}

        <div className="sidebar-help">
          <div className="help-icon">
            <Sparkles size={18} />
          </div>

          <div>
            <h4>Need Help?</h4>
            <p>Ask EduNova AI</p>
          </div>

          <button onClick={() => navigate("/chat")}>
            <ChevronRight size={18} />
          </button>
        </div>

      </aside>

      {/* ================= MAIN CONTENT ================= */}

      <main className="dashboard-main">

        {/* Top Header */}

        <header className="dashboard-topbar">

          <div className="mobile-logo">
            <Bot size={22} />
            <span>EduNova<span>AI</span></span>
          </div>

          <div className="dashboard-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search anything..."
            />
          </div>

          <div className="topbar-right">

            <button className="notification-btn">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="topbar-profile">
              <div className="top-avatar">K</div>

              <div>
                <h4>Khushi</h4>
                <p>Student</p>
              </div>
            </div>

          </div>
        </header>

        {/* Dashboard Content */}

        <div className="dashboard-content">

          {/* Welcome */}

          <motion.section
            className="welcome-section"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <p className="welcome-small">
                STUDENT DASHBOARD
              </p>

              <h1>
                Good Morning, Khushi 👋
              </h1>

              <p className="welcome-description">
                Ready to continue your learning journey?
                Let's make today productive.
              </p>

              <div className="welcome-actions">

                <Link
                  to="/chat"
                  className="start-learning-btn"
                >
                  <Bot size={18} />
                  Ask EduNova AI
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/study-planner"
                  className="view-plan-btn"
                >
                  View Today's Plan
                </Link>

              </div>
            </div>

            <div className="welcome-illustration">

              <div className="floating-dot dot-one"></div>
              <div className="floating-dot dot-two"></div>

              <div className="robot-circle">
                <Bot size={90} />
              </div>

              <div className="ai-badge">
                <Sparkles size={15} />
                AI Ready
              </div>

            </div>
          </motion.section>

          {/* ================= STATS ================= */}

          <section className="stats-grid">

            <motion.div
              className="dashboard-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="stat-icon green">
                <BookOpen size={22} />
              </div>

              <div>
                <p>Total Subjects</p>
                <h2>12</h2>
                <span className="positive">
                  +2 this month
                </span>
              </div>
            </motion.div>

            <motion.div
              className="dashboard-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="stat-icon blue">
                <Clock3 size={22} />
              </div>

              <div>
                <p>Study Hours</p>
                <h2>24h</h2>
                <span className="positive">
                  +4h this week
                </span>
              </div>
            </motion.div>

            <motion.div
              className="dashboard-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="stat-icon purple">
                <TrendingUp size={22} />
              </div>

              <div>
                <p>Overall Progress</p>
                <h2>78%</h2>
                <span className="positive">
                  +6% this month
                </span>
              </div>
            </motion.div>

            <motion.div
              className="dashboard-stat-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="stat-icon orange">
                <Trophy size={22} />
              </div>

              <div>
                <p>Achievements</p>
                <h2>15</h2>
                <span className="positive">
                  3 new badges
                </span>
              </div>
            </motion.div>

          </section>

          {/* ================= MAIN GRID ================= */}

          <section className="dashboard-grid">

            {/* Today's Tasks */}

            <div className="dashboard-card tasks-card">

              <div className="card-heading">
                <div>
                  <p className="card-label">TODAY</p>
                  <h2>Today's Learning</h2>
                </div>

                <Link to="/study-planner">
                  View Plan
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="task-progress-info">
                <span>
                  {completedTasks} of {tasks.length} completed
                </span>

                <strong>{taskProgress}%</strong>
              </div>

              <div className="task-progress-bar">
                <div
                  style={{ width: `${taskProgress}%` }}
                ></div>
              </div>

              <div className="tasks-list">

                {tasks.map((task) => (
                  <div
                    className={`dashboard-task ${
                      task.completed ? "completed" : ""
                    }`}
                    key={task.id}
                  >

                    <button
                      className="task-check"
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.completed ? (
                        <CheckCircle2 size={22} />
                      ) : (
                        <Circle size={22} />
                      )}
                    </button>

                    <div className="task-info">
                      <h3>{task.title}</h3>
                      <p>{task.topic}</p>
                    </div>

                    <div className="task-time">
                      <Clock3 size={14} />
                      {task.time}
                    </div>

                  </div>
                ))}

              </div>

            </div>

            {/* AI Recommendation */}

            <div className="dashboard-card ai-card">

              <div className="ai-card-top">
                <div className="ai-card-icon">
                  <Bot size={25} />
                </div>

                <span>
                  <Sparkles size={14} />
                  AI Recommendation
                </span>
              </div>

              <h2>
                Your next best
                <br />
                learning step
              </h2>

              <p>
                Based on your progress, EduNova recommends
                revising <strong>DBMS Normalization</strong>
                before moving to the next topic.
              </p>

              <div className="ai-recommendation">

                <div className="recommendation-icon">
                  <Target size={19} />
                </div>

                <div>
                  <span>Recommended</span>
                  <h4>DBMS — Normalization</h4>
                  <p>40 minutes</p>
                </div>

              </div>

              <Link
                to="/chat"
                className="ai-action-btn"
              >
                Start with AI
                <ArrowRight size={16} />
              </Link>

            </div>

          </section>

          {/* ================= BOTTOM GRID ================= */}

          <section className="bottom-dashboard-grid">

            {/* Progress */}

            <div className="dashboard-card progress-card">

              <div className="card-heading">
                <div>
                  <p className="card-label">PERFORMANCE</p>
                  <h2>Subject Progress</h2>
                </div>

                <Link to="/progress">
                  View All
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="subject-list">

                <div className="subject-row">
                  <div className="subject-name">
                    <span className="subject-dot green-dot"></span>
                    <span>Data Structures</span>
                  </div>

                  <div className="subject-bar">
                    <div style={{ width: "82%" }}></div>
                  </div>

                  <strong>82%</strong>
                </div>

                <div className="subject-row">
                  <div className="subject-name">
                    <span className="subject-dot blue-dot"></span>
                    <span>Database Management</span>
                  </div>

                  <div className="subject-bar">
                    <div style={{ width: "76%" }}></div>
                  </div>

                  <strong>76%</strong>
                </div>

                <div className="subject-row">
                  <div className="subject-name">
                    <span className="subject-dot purple-dot"></span>
                    <span>Computer Networks</span>
                  </div>

                  <div className="subject-bar">
                    <div style={{ width: "68%" }}></div>
                  </div>

                  <strong>68%</strong>
                </div>

                <div className="subject-row">
                  <div className="subject-name">
                    <span className="subject-dot orange-dot"></span>
                    <span>Software Engineering</span>
                  </div>

                  <div className="subject-bar">
                    <div style={{ width: "88%" }}></div>
                  </div>

                  <strong>88%</strong>
                </div>

              </div>

            </div>

            {/* Quick Actions */}

            <div className="dashboard-card quick-actions-card">

              <div className="card-heading">
                <div>
                  <p className="card-label">SHORTCUTS</p>
                  <h2>Quick Actions</h2>
                </div>
              </div>

              <div className="quick-actions">

                <button
                  onClick={() => navigate("/chat")}
                >
                  <div className="quick-icon green">
                    <Bot size={20} />
                  </div>

                  <div>
                    <h3>Ask AI</h3>
                    <p>Get instant answers</p>
                  </div>

                  <ChevronRight size={18} />
                </button>

                <button
                  onClick={() => navigate("/exam-prep")}
                >
                  <div className="quick-icon blue">
                    <ClipboardCheck size={20} />
                  </div>

                  <div>
                    <h3>Take a Test</h3>
                    <p>Test your knowledge</p>
                  </div>

                  <ChevronRight size={18} />
                </button>

                <button
                  onClick={() => navigate("/study-planner")}
                >
                  <div className="quick-icon purple">
                    <CalendarDays size={20} />
                  </div>

                  <div>
                    <h3>Plan Study</h3>
                    <p>Manage your schedule</p>
                  </div>

                  <ChevronRight size={18} />
                </button>

              </div>

            </div>

          </section>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;