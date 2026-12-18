import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  Clock3,
  CheckCircle2,
  Circle,
  Plus,
  Target,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Trash2,
} from "lucide-react";

import "./StudyPlanner.css";

function StudyPlanner() {
  const [selectedDay, setSelectedDay] = useState(0);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      subject: "Data Structures",
      topic: "Stack & Queue",
      time: "09:00 AM",
      duration: "60 min",
      completed: true,
    },
    {
      id: 2,
      subject: "C Programming",
      topic: "Pointers & Arrays",
      time: "11:00 AM",
      duration: "45 min",
      completed: false,
    },
    {
      id: 3,
      subject: "Database",
      topic: "Normalization",
      time: "02:00 PM",
      duration: "60 min",
      completed: false,
    },
    {
      id: 4,
      subject: "Python",
      topic: "Functions & Modules",
      time: "05:00 PM",
      duration: "45 min",
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState("");
  const [showAddTask, setShowAddTask] = useState(false);

  const days = [
    { day: "Mon", date: "07" },
    { day: "Tue", date: "08" },
    { day: "Wed", date: "09" },
    { day: "Thu", date: "10" },
    { day: "Fri", date: "11" },
    { day: "Sat", date: "12" },
    { day: "Sun", date: "13" },
  ];

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      subject: "Personal Study",
      topic: newTask,
      time: "07:00 PM",
      duration: "45 min",
      completed: false,
    };

    setTasks((prev) => [...prev, task]);
    setNewTask("");
    setShowAddTask(false);
  };

  const completedTasks = tasks.filter((task) => task.completed).length;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="planner-page">

      {/* TOP HEADER */}
      <header className="planner-header">
        <div>
          <p className="planner-breadcrumb">
            Dashboard / Study Planner
          </p>

          <h1>Study Planner</h1>

          <p className="planner-subtitle">
            Plan your study sessions and stay consistent with your goals.
          </p>
        </div>

        <button
          className="add-task-header"
          onClick={() => setShowAddTask(true)}
        >
          <Plus size={17} />
          Add Task
        </button>
      </header>

      {/* OVERVIEW CARDS */}
      <section className="planner-stats">

        <motion.div
          className="planner-stat-card"
          whileHover={{ y: -4 }}
        >
          <div className="planner-stat-icon green">
            <Target size={21} />
          </div>

          <div>
            <span>Today's Progress</span>
            <strong>{progress}%</strong>
          </div>
        </motion.div>

        <motion.div
          className="planner-stat-card"
          whileHover={{ y: -4 }}
        >
          <div className="planner-stat-icon blue">
            <BookOpen size={21} />
          </div>

          <div>
            <span>Study Sessions</span>
            <strong>{tasks.length}</strong>
          </div>
        </motion.div>

        <motion.div
          className="planner-stat-card"
          whileHover={{ y: -4 }}
        >
          <div className="planner-stat-icon purple">
            <Clock3 size={21} />
          </div>

          <div>
            <span>Study Time</span>
            <strong>3h 45m</strong>
          </div>
        </motion.div>

        <motion.div
          className="planner-stat-card"
          whileHover={{ y: -4 }}
        >
          <div className="planner-stat-icon orange">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Completed</span>
            <strong>
              {completedTasks}/{tasks.length}
            </strong>
          </div>
        </motion.div>

      </section>

      {/* MAIN CONTENT */}
      <div className="planner-grid">

        {/* LEFT */}
        <section className="planner-main">

          {/* CALENDAR */}
          <div className="calendar-card">

            <div className="calendar-header">

              <div>
                <h2>September 2026</h2>
                <p>Select a day to view your schedule</p>
              </div>

              <div className="calendar-controls">
                <button>
                  <ChevronLeft size={17} />
                </button>

                <button>
                  <ChevronRight size={17} />
                </button>
              </div>

            </div>

            <div className="days-container">

              {days.map((item, index) => (
                <button
                  key={item.date}
                  className={`day-box ${
                    selectedDay === index ? "active" : ""
                  }`}
                  onClick={() => setSelectedDay(index)}
                >
                  <span>{item.day}</span>
                  <strong>{item.date}</strong>
                </button>
              ))}

            </div>

          </div>

          {/* TODAY'S SCHEDULE */}
          <div className="schedule-card">

            <div className="section-heading">

              <div>
                <h2>Today's Learning</h2>
                <p>
                  {completedTasks} of {tasks.length} tasks completed
                </p>
              </div>

              <span className="progress-badge">
                {progress}%
              </span>

            </div>

            <div className="progress-line">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="task-list">

              {tasks.length === 0 ? (
                <div className="empty-task">
                  <BookOpen size={30} />
                  <p>No study tasks available.</p>
                </div>
              ) : (
                tasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    className={`study-task ${
                      task.completed ? "completed" : ""
                    }`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >

                    <button
                      className="task-check"
                      onClick={() => toggleTask(task.id)}
                    >
                      {task.completed ? (
                        <CheckCircle2 size={23} />
                      ) : (
                        <Circle size={23} />
                      )}
                    </button>

                    <div className="task-time">
                      <Clock3 size={14} />
                      <span>{task.time}</span>
                    </div>

                    <div className="task-info">
                      <strong>{task.subject}</strong>
                      <p>{task.topic}</p>
                    </div>

                    <span className="task-duration">
                      {task.duration}
                    </span>

                    <button
                      className="delete-task"
                      onClick={() => deleteTask(task.id)}
                      title="Delete task"
                    >
                      <Trash2 size={15} />
                    </button>

                  </motion.div>
                ))
              )}

            </div>

          </div>

          {/* AI STUDY PLAN */}
          <div className="ai-plan-card">

            <div className="ai-plan-icon">
              <BrainCircuit size={25} />
            </div>

            <div className="ai-plan-content">
              <div className="ai-plan-title">
                <h2>AI Recommended Study Plan</h2>
                <span>
                  <Sparkles size={12} />
                  AI Powered
                </span>
              </div>

              <p>
                Based on your current progress, EduNova AI recommends
                focusing more on Database and C Programming today.
              </p>

              <div className="ai-plan-tags">
                <span>Database Revision</span>
                <span>C Programming Practice</span>
                <span>30 Min MCQs</span>
              </div>
            </div>

            <button className="view-plan-btn">
              View Plan
            </button>

          </div>

        </section>

        {/* RIGHT */}
        <aside className="planner-side">

          {/* WEEKLY GOAL */}
          <div className="goal-card">

            <div className="goal-top">
              <div>
                <span>Weekly Goal</span>
                <h2>12 Hours</h2>
              </div>

              <div className="goal-icon">
                <Target size={21} />
              </div>
            </div>

            <div className="goal-progress">
              <div style={{ width: "68%" }}></div>
            </div>

            <div className="goal-bottom">
              <span>8h 10m completed</span>
              <strong>68%</strong>
            </div>

          </div>

          {/* SUBJECT PROGRESS */}
          <div className="subject-card">

            <div className="side-heading">
              <h2>Subject Progress</h2>
              <button>View All</button>
            </div>

            <div className="subject-progress">

              <div className="subject-row">
                <div className="subject-label">
                  <span>Data Structures</span>
                  <strong>82%</strong>
                </div>

                <div className="subject-bar">
                  <div style={{ width: "82%" }}></div>
                </div>
              </div>

              <div className="subject-row">
                <div className="subject-label">
                  <span>C Programming</span>
                  <strong>74%</strong>
                </div>

                <div className="subject-bar">
                  <div style={{ width: "74%" }}></div>
                </div>
              </div>

              <div className="subject-row">
                <div className="subject-label">
                  <span>Database</span>
                  <strong>61%</strong>
                </div>

                <div className="subject-bar">
                  <div style={{ width: "61%" }}></div>
                </div>
              </div>

              <div className="subject-row">
                <div className="subject-label">
                  <span>Python</span>
                  <strong>88%</strong>
                </div>

                <div className="subject-bar">
                  <div style={{ width: "88%" }}></div>
                </div>
              </div>

            </div>

          </div>

          {/* UPCOMING EXAMS */}
          <div className="exam-card">

            <div className="side-heading">
              <h2>Upcoming Exams</h2>
              <CalendarDays size={17} />
            </div>

            <div className="exam-item">
              <div className="exam-date">
                <strong>18</strong>
                <span>SEP</span>
              </div>

              <div>
                <strong>Data Structures</strong>
                <p>6 days remaining</p>
              </div>
            </div>

            <div className="exam-item">
              <div className="exam-date">
                <strong>22</strong>
                <span>SEP</span>
              </div>

              <div>
                <strong>Database Management</strong>
                <p>10 days remaining</p>
              </div>
            </div>

          </div>

          {/* PRODUCTIVITY */}
          <div className="productivity-card">

            <div className="productivity-icon">
              <Sparkles size={20} />
            </div>

            <h3>Keep Going! 🚀</h3>

            <p>
              You're building a strong study habit.
              Complete one more session today.
            </p>

            <div className="streak">
              🔥 <strong>5 Day Streak</strong>
            </div>

          </div>

        </aside>

      </div>

      {/* ADD TASK MODAL */}
      {showAddTask && (
        <div
          className="modal-overlay"
          onClick={() => setShowAddTask(false)}
        >

          <motion.div
            className="add-task-modal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">
              <div>
                <h2>Add Study Task</h2>
                <p>Create a new task for your study schedule.</p>
              </div>

              <button onClick={() => setShowAddTask(false)}>
                ×
              </button>
            </div>

            <form onSubmit={addTask}>

              <label>Task / Topic</label>

              <input
                type="text"
                placeholder="e.g. Revise SQL Queries"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                autoFocus
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowAddTask(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-task-btn"
                >
                  Add Task
                </button>
              </div>

            </form>

          </motion.div>

        </div>
      )}

    </div>
  );
}

export default StudyPlanner;