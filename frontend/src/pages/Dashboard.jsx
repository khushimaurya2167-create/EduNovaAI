import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Sidebar */}

      <aside className="sidebar">

        <h2>🤖 EduNova AI</h2>

        <ul>

          <li>🏠 Dashboard</li>

          <li>📚 Study Planner</li>

          <li>📝 Exam Prep</li>

          <li>🤖 AI Chat</li>

          <li>📊 Progress</li>

          <li>👤 Profile</li>

          <li>⚙ Settings</li>

        </ul>

      </aside>

      {/* Main */}

      <main className="main-content">

        <h1>Welcome Back, Khushi 👋</h1>

        <div className="cards">

          <div className="card">

            <h2>Today's Study</h2>

            <h1>3 Hours</h1>

          </div>

          <div className="card">

            <h2>Completed</h2>

            <h1>82%</h1>

          </div>

          <div className="card">

            <h2>AI Score</h2>

            <h1>95%</h1>

          </div>

        </div>

        <div className="planner">

          <h2>Today's Planner</h2>

          <ul>

            <li>✔ Computer Graphics</li>

            <li>✔ Data Mining</li>

            <li>✔ IoT Revision</li>

            <li>✔ Placement Aptitude</li>

          </ul>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;