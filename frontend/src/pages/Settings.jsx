import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  BrainCircuit,
  ChevronRight,
  Globe2,
  LayoutDashboard,
  LogOut,
  Moon,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  User,
  BookOpen,
  GraduationCap,
  BarChart3,
  Save,
  CheckCircle2,
} from "lucide-react";

import "./Settings.css";

function Settings() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(true);
  const [studyReminder, setStudyReminder] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  const Toggle = ({ enabled, onChange }) => (
    <button
      className={`settings-toggle ${enabled ? "active" : ""}`}
      onClick={() => onChange(!enabled)}
      aria-label="Toggle setting"
    >
      <span></span>
    </button>
  );

  return (
    <div className={`settings-page ${darkMode ? "dark-mode" : ""}`}>

      {/* ================= SIDEBAR ================= */}

      <aside className="settings-sidebar">

        <div className="settings-brand">
          <div className="settings-brand-icon">
            <BrainCircuit size={25} />
          </div>

          <div>
            <h2>
              EduNova<span>AI</span>
            </h2>
            <p>Student Assistant</p>
          </div>
        </div>

        <div className="settings-menu-section">

          <p className="settings-menu-title">
            MAIN MENU
          </p>

          <button
            className="settings-side-item"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </button>

          <button
            className="settings-side-item"
            onClick={() => navigate("/chat")}
          >
            <BrainCircuit size={19} />
            <span>AI Assistant</span>
          </button>

          <button
            className="settings-side-item"
            onClick={() => navigate("/study-planner")}
          >
            <BookOpen size={19} />
            <span>Study Planner</span>
          </button>

          <button
            className="settings-side-item"
            onClick={() => navigate("/exam-prep")}
          >
            <GraduationCap size={19} />
            <span>Exam Preparation</span>
          </button>

          <button
            className="settings-side-item"
            onClick={() => navigate("/progress")}
          >
            <BarChart3 size={19} />
            <span>My Progress</span>
          </button>

        </div>

        <div className="settings-menu-section account-section">

          <p className="settings-menu-title">
            ACCOUNT
          </p>

          <button
            className="settings-side-item"
            onClick={() => navigate("/profile")}
          >
            <User size={19} />
            <span>My Profile</span>
          </button>

          <button className="settings-side-item active">
            <SlidersHorizontal size={19} />
            <span>Settings</span>
          </button>

        </div>

        <div className="settings-help-card">

          <div className="settings-help-icon">
            <BrainCircuit size={21} />
          </div>

          <h4>Need Help?</h4>

          <p>
            Ask EduNova AI if you need help with your settings.
          </p>

          <button onClick={() => navigate("/chat")}>
            Ask AI
            <ChevronRight size={15} />
          </button>

        </div>

      </aside>

      {/* ================= MAIN ================= */}

      <main className="settings-main">

        {/* HEADER */}

        <header className="settings-header">

          <div>

            <button
              className="settings-back"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft size={16} />
              Dashboard
            </button>

            <h1>Settings</h1>

            <p>
              Manage your EduNova AI preferences and account.
            </p>

          </div>

          <div className="settings-avatar">
            K
          </div>

        </header>

        {/* ================= CONTENT ================= */}

        <div className="settings-layout">

          {/* LEFT SETTINGS */}

          <div className="settings-content">

            {/* NOTIFICATIONS */}

            <section className="settings-card">

              <div className="settings-card-header">

                <div className="settings-heading-icon green">
                  <Bell size={20} />
                </div>

                <div>
                  <h2>Notifications</h2>
                  <p>
                    Control how EduNova AI keeps you updated.
                  </p>
                </div>

              </div>

              <div className="setting-row">

                <div className="setting-info">
                  <h4>Push Notifications</h4>
                  <p>
                    Receive notifications about your learning activity.
                  </p>
                </div>

                <Toggle
                  enabled={notifications}
                  onChange={setNotifications}
                />

              </div>

              <div className="setting-row">

                <div className="setting-info">
                  <h4>Study Reminders</h4>
                  <p>
                    Get reminders when it is time to study.
                  </p>
                </div>

                <Toggle
                  enabled={studyReminder}
                  onChange={setStudyReminder}
                />

              </div>

              <div className="setting-row">

                <div className="setting-info">
                  <h4>Email Updates</h4>
                  <p>
                    Receive important updates and learning reports.
                  </p>
                </div>

                <Toggle
                  enabled={emailUpdates}
                  onChange={setEmailUpdates}
                />

              </div>

            </section>

            {/* APPEARANCE */}

            <section className="settings-card">

              <div className="settings-card-header">

                <div className="settings-heading-icon purple">
                  <Palette size={20} />
                </div>

                <div>
                  <h2>Appearance</h2>
                  <p>
                    Customize how EduNova AI looks.
                  </p>
                </div>

              </div>

              <div className="setting-row">

                <div className="setting-info setting-with-icon">

                  <div className="mini-setting-icon">
                    <Moon size={17} />
                  </div>

                  <div>
                    <h4>Dark Mode</h4>
                    <p>
                      Use a darker interface for comfortable viewing.
                    </p>
                  </div>

                </div>

                <Toggle
                  enabled={darkMode}
                  onChange={setDarkMode}
                />

              </div>

              <div className="setting-row">

                <div className="setting-info setting-with-icon">

                  <div className="mini-setting-icon">
                    <Globe2 size={17} />
                  </div>

                  <div>
                    <h4>Language</h4>
                    <p>
                      Select your preferred language.
                    </p>
                  </div>

                </div>

                <select
                  className="language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Gujarati</option>
                </select>

              </div>

            </section>

            {/* PRIVACY */}

            <section className="settings-card">

              <div className="settings-card-header">

                <div className="settings-heading-icon blue">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <h2>Privacy & Security</h2>
                  <p>
                    Manage your account security and privacy.
                  </p>
                </div>

              </div>

              <button className="security-row">

                <div className="security-left">

                  <div className="security-icon">
                    <ShieldCheck size={18} />
                  </div>

                  <div>
                    <h4>Password & Security</h4>
                    <p>
                      Manage your password and security options.
                    </p>
                  </div>

                </div>

                <ChevronRight size={17} />

              </button>

              <button className="security-row">

                <div className="security-left">

                  <div className="security-icon">
                    <User size={18} />
                  </div>

                  <div>
                    <h4>Account Privacy</h4>
                    <p>
                      Manage your personal information.
                    </p>
                  </div>

                </div>

                <ChevronRight size={17} />

              </button>

            </section>

            {/* SAVE */}

            <div className="settings-save-area">

              {saved && (
                <div className="saved-message">
                  <CheckCircle2 size={16} />
                  Settings saved successfully
                </div>
              )}

              <button
                className="save-settings-btn"
                onClick={handleSave}
              >
                <Save size={17} />
                Save Changes
              </button>

            </div>

            {/* LOGOUT */}

            <button
              className="logout-btn"
              onClick={() => navigate("/login")}
            >
              <LogOut size={17} />
              Logout from EduNova AI
            </button>

          </div>

          {/* RIGHT SIDE */}

          <aside className="settings-summary">

            <div className="summary-card">

              <div className="summary-top-icon">
                <BrainCircuit size={25} />
              </div>

              <span>EDUNOVA AI</span>

              <h2>
                Your settings,
                <br />
                your experience.
              </h2>

              <p>
                Customize notifications, appearance and privacy
                settings to make EduNova AI work better for you.
              </p>

            </div>

            <div className="preference-card">

              <h3>Current Preferences</h3>

              <div className="preference-item">
                <span>Notifications</span>
                <strong>
                  {notifications ? "On" : "Off"}
                </strong>
              </div>

              <div className="preference-item">
                <span>Study Reminder</span>
                <strong>
                  {studyReminder ? "On" : "Off"}
                </strong>
              </div>

              <div className="preference-item">
                <span>Language</span>
                <strong>{language}</strong>
              </div>

              <div className="preference-item">
                <span>Theme</span>
                <strong>
                  {darkMode ? "Dark" : "Light"}
                </strong>
              </div>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}

export default Settings;