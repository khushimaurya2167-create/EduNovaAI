import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Award,
  BarChart3,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Flame,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Target,
  TrendingUp,
  Trophy,
  User,
  Zap,
  CalendarDays,
  Star,
} from "lucide-react";

import "./Progress.css";

function Progress() {
  const navigate = useNavigate();

  const [timeFilter, setTimeFilter] = useState("This Week");

  const subjects = [
    {
      name: "Data Structures",
      progress: 86,
      score: 91,
      completed: 18,
      total: 22,
      icon: "🌳",
      className: "green",
    },
    {
      name: "Database Management",
      progress: 74,
      score: 84,
      completed: 16,
      total: 22,
      icon: "🗄️",
      className: "blue",
    },
    {
      name: "Computer Networks",
      progress: 63,
      score: 78,
      completed: 13,
      total: 22,
      icon: "🌐",
      className: "purple",
    },
    {
      name: "Operating System",
      progress: 79,
      score: 87,
      completed: 17,
      total: 22,
      icon: "⚙️",
      className: "orange",
    },
  ];

  const weeklyData = [
    { day: "Mon", hours: 2.5 },
    { day: "Tue", hours: 3.2 },
    { day: "Wed", hours: 1.8 },
    { day: "Thu", hours: 4.1 },
    { day: "Fri", hours: 3.6 },
    { day: "Sat", hours: 5.2 },
    { day: "Sun", hours: 2.9 },
  ];

  const achievements = [
    {
      icon: <Flame size={22} />,
      title: "7 Day Streak",
      description: "Studied for 7 consecutive days",
      unlocked: true,
    },
    {
      icon: <Trophy size={22} />,
      title: "Top Performer",
      description: "Scored above 80% in a mock test",
      unlocked: true,
    },
    {
      icon: <BookOpen size={22} />,
      title: "Bookworm",
      description: "Completed 25 study sessions",
      unlocked: true,
    },
    {
      icon: <Target size={22} />,
      title: "Goal Crusher",
      description: "Complete 50 learning goals",
      unlocked: false,
    },
  ];

  const maxHours = Math.max(...weeklyData.map((item) => item.hours));

  return (
    <div className="progress-page">

      {/* ================= SIDEBAR ================= */}

      <aside className="progress-sidebar">

        <div className="progress-brand">
          <div className="progress-brand-icon">
            <BrainCircuit size={25} />
          </div>

          <div>
            <h2>
              EduNova<span>AI</span>
            </h2>
            <p>Student Assistant</p>
          </div>
        </div>

        <div className="progress-menu-section">
          <p className="progress-menu-title">MAIN MENU</p>

          <button
            className="progress-side-item"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className="progress-side-item"
            onClick={() => navigate("/chat")}
          >
            <BrainCircuit size={19} />
            <span>AI Assistant</span>
          </button>

          <button
            className="progress-side-item"
            onClick={() => navigate("/study-planner")}
          >
            <BookOpen size={19} />
            <span>Study Planner</span>
          </button>

          <button
            className="progress-side-item"
            onClick={() => navigate("/exam-prep")}
          >
            <GraduationCap size={19} />
            <span>Exam Preparation</span>
          </button>

          <button className="progress-side-item active">
            <BarChart3 size={19} />
            <span>My Progress</span>
          </button>
        </div>

        <div className="progress-menu-section account-menu">
          <p className="progress-menu-title">ACCOUNT</p>

          <button
            className="progress-side-item"
            onClick={() => navigate("/profile")}
          >
            <User size={19} />
            <span>My Profile</span>
          </button>

          <button
            className="progress-side-item"
            onClick={() => navigate("/settings")}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>
        </div>

        <div className="progress-help-card">
          <div className="progress-help-icon">
            <BrainCircuit size={21} />
          </div>

          <h4>Need Help?</h4>

          <p>
            Ask EduNova AI how you can improve your learning performance.
          </p>

          <button onClick={() => navigate("/chat")}>
            Ask AI
            <ChevronRight size={15} />
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}

      <main className="progress-main">

        {/* TOPBAR */}

        <header className="progress-header">

          <div>
            <button
              className="progress-back"
              onClick={() => navigate("/dashboard")}
            >
              ← Dashboard
            </button>

            <h1>My Progress</h1>

            <p>
              Track your learning journey and see how far you've come.
            </p>
          </div>

          <div className="progress-header-right">

            <div className="progress-streak">
              <Flame size={17} />
              <span>7 Day Streak</span>
            </div>

            <div className="progress-avatar">K</div>

          </div>
        </header>

        {/* ================= OVERVIEW STATS ================= */}

        <section className="progress-stats">

          <div className="progress-stat-card">
            <div className="progress-stat-icon green">
              <TrendingUp size={21} />
            </div>

            <div>
              <span>Overall Progress</span>
              <h3>76%</h3>
              <small>+9% this month</small>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon blue">
              <Clock3 size={21} />
            </div>

            <div>
              <span>Total Study Time</span>
              <h3>48.5h</h3>
              <small>+6.2h this week</small>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon purple">
              <Target size={21} />
            </div>

            <div>
              <span>Goals Completed</span>
              <h3>32</h3>
              <small>8 goals remaining</small>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon orange">
              <Star size={21} />
            </div>

            <div>
              <span>Average Score</span>
              <h3>85%</h3>
              <small>Excellent performance</small>
            </div>
          </div>

        </section>

        {/* ================= MAIN GRID ================= */}

        <section className="progress-grid">

          {/* WEEKLY ACTIVITY */}

          <div className="progress-card activity-card">

            <div className="progress-card-header">

              <div>
                <h2>Weekly Study Activity</h2>
                <p>Your study hours throughout the week.</p>
              </div>

              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
              >
                <option>This Week</option>
                <option>Last Week</option>
                <option>This Month</option>
              </select>

            </div>

            <div className="activity-summary">
              <div>
                <strong>23.3h</strong>
                <span>Total study time</span>
              </div>

              <div className="activity-growth">
                <TrendingUp size={15} />
                <span>+18.4%</span>
              </div>
            </div>

            <div className="bar-chart">

              {weeklyData.map((item) => (
                <div className="bar-column" key={item.day}>

                  <div className="bar-value">
                    {item.hours}h
                  </div>

                  <div className="bar-wrapper">

                    <div
                      className="study-bar"
                      style={{
                        height: `${(item.hours / maxHours) * 100}%`,
                      }}
                    ></div>

                  </div>

                  <span>{item.day}</span>

                </div>
              ))}

            </div>

          </div>

          {/* LEARNING SCORE */}

          <div className="progress-card learning-score-card">

            <div className="progress-card-header">
              <div>
                <h2>Learning Score</h2>
                <p>Based on your recent activity.</p>
              </div>

              <Award size={21} />
            </div>

            <div className="score-circle">

              <div className="score-inner">
                <strong>85</strong>
                <span>/ 100</span>
              </div>

            </div>

            <div className="score-status">
              <CheckCircle2 size={17} />
              Excellent
            </div>

            <p className="score-message">
              Your learning performance is above average. Keep
              maintaining your current study consistency.
            </p>

            <div className="score-breakdown">

              <div>
                <span>Consistency</span>
                <strong>88%</strong>
              </div>

              <div>
                <span>Accuracy</span>
                <strong>84%</strong>
              </div>

              <div>
                <span>Completion</span>
                <strong>83%</strong>
              </div>

            </div>

          </div>

        </section>

        {/* ================= SUBJECT PERFORMANCE ================= */}

        <section className="progress-card subject-performance">

          <div className="progress-card-header">

            <div>
              <h2>Subject Performance</h2>
              <p>Track your progress and scores in each subject.</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate("/study-planner")}
            >
              Study Planner
              <ChevronRight size={15} />
            </button>

          </div>

          <div className="subject-performance-list">

            {subjects.map((subject) => (
              <div className="performance-row" key={subject.name}>

                <div className="performance-subject">

                  <div className="subject-emoji">
                    {subject.icon}
                  </div>

                  <div>
                    <h4>{subject.name}</h4>
                    <span>
                      {subject.completed} / {subject.total} topics
                    </span>
                  </div>

                </div>

                <div className="performance-progress">

                  <div className="performance-track">
                    <div
                      className={`performance-fill ${subject.className}`}
                      style={{
                        width: `${subject.progress}%`,
                      }}
                    ></div>
                  </div>

                  <strong>{subject.progress}%</strong>

                </div>

                <div className="performance-score">

                  <span>Score</span>

                  <strong>{subject.score}%</strong>

                </div>

                <button
                  className="performance-btn"
                  onClick={() => navigate("/exam-prep")}
                >
                  Practice
                  <ChevronRight size={14} />
                </button>

              </div>
            ))}

          </div>

        </section>

        {/* ================= BOTTOM GRID ================= */}

        <section className="progress-bottom-grid">

          {/* ACHIEVEMENTS */}

          <div className="progress-card achievements-card">

            <div className="progress-card-header">

              <div>
                <h2>Achievements</h2>
                <p>Your learning milestones.</p>
              </div>

              <Trophy size={21} />

            </div>

            <div className="achievement-list">

              {achievements.map((achievement) => (
                <div
                  className={`achievement-item ${
                    !achievement.unlocked ? "locked" : ""
                  }`}
                  key={achievement.title}
                >

                  <div className="achievement-icon">
                    {achievement.icon}
                  </div>

                  <div className="achievement-info">
                    <h4>{achievement.title}</h4>
                    <p>{achievement.description}</p>
                  </div>

                  {achievement.unlocked ? (
                    <CheckCircle2
                      className="achievement-check"
                      size={18}
                    />
                  ) : (
                    <Target
                      className="achievement-lock"
                      size={17}
                    />
                  )}

                </div>
              ))}

            </div>

          </div>

          {/* AI INSIGHT */}

          <div className="progress-card ai-insight-card">

            <div className="ai-insight-icon">
              <BrainCircuit size={25} />
            </div>

            <span className="ai-insight-label">
              AI LEARNING INSIGHT
            </span>

            <h2>You're improving consistently! 🚀</h2>

            <p>
              Your study time increased by 18% this week and your
              average test score improved by 6%. Data Structures is
              currently your strongest subject.
            </p>

            <div className="ai-insight-stat">

              <div>
                <Zap size={18} />
              </div>

              <span>
                Recommended focus
                <strong>Computer Networks</strong>
              </span>

            </div>

            <button
              onClick={() => navigate("/chat")}
            >
              Ask AI for Improvement Tips
              <ChevronRight size={16} />
            </button>

          </div>

        </section>

        {/* ================= GOAL ================= */}

        <section className="monthly-goal">

          <div className="goal-icon">
            <Target size={23} />
          </div>

          <div className="goal-content">

            <span>MONTHLY LEARNING GOAL</span>

            <h2>
              Complete 40 Study Sessions
            </h2>

            <p>
              You have completed 32 out of 40 sessions.
            </p>

            <div className="goal-progress-track">
              <div
                className="goal-progress-fill"
                style={{ width: "80%" }}
              ></div>
            </div>

          </div>

          <div className="goal-percentage">
            <strong>80%</strong>
            <span>32 / 40</span>
          </div>

        </section>

      </main>
    </div>
  );
}

export default Progress;