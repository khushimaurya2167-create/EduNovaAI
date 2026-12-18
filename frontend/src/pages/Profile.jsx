import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  GraduationCap,
  Edit3,
  Save,
  Award,
  BookOpen,
  Target,
} from "lucide-react";
import "./Profile.css";

function Profile() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Khushi",
    email: "student@edunova.ai",
    course: "Diploma in Information Technology",
    college: "Parul University",
    year: "2nd Year",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    setEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-page">

      {/* Header */}
      <div className="profile-header">
        <div>
          <p className="profile-label">STUDENT PROFILE</p>
          <h1>My Profile</h1>
          <p>Manage your personal and academic information.</p>
        </div>
      </div>

      {/* Profile Top */}
      <motion.div
        className="profile-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="profile-avatar">
          K
        </div>

        <div className="profile-main-info">
          <h2>{profile.name}</h2>
          <p>{profile.course}</p>
          <span>{profile.college}</span>
        </div>

        <button
          className="edit-profile-btn"
          onClick={() => {
            if (editing) {
              handleSave();
            } else {
              setEditing(true);
            }
          }}
        >
          {editing ? <Save size={17} /> : <Edit3 size={17} />}
          {editing ? "Save Profile" : "Edit Profile"}
        </button>
      </motion.div>

      {/* Content */}
      <div className="profile-grid">

        {/* Personal Information */}
        <div className="profile-card">

          <div className="profile-card-title">
            <User size={21} />
            <h2>Personal Information</h2>
          </div>

          <div className="profile-fields">

            <div className="profile-field">
              <label>Full Name</label>

              <div className="field-input">
                <User size={17} />

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>Email Address</label>

              <div className="field-input">
                <Mail size={17} />

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>

          </div>

        </div>

        {/* Academic Information */}
        <div className="profile-card">

          <div className="profile-card-title">
            <GraduationCap size={21} />
            <h2>Academic Information</h2>
          </div>

          <div className="profile-fields">

            <div className="profile-field">
              <label>Course</label>

              <div className="field-input">
                <BookOpen size={17} />

                <input
                  type="text"
                  name="course"
                  value={profile.course}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>College / University</label>

              <div className="field-input">
                <GraduationCap size={17} />

                <input
                  type="text"
                  name="college"
                  value={profile.college}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>Current Year</label>

              <div className="field-input">
                <Target size={17} />

                <input
                  type="text"
                  name="year"
                  value={profile.year}
                  onChange={handleChange}
                  disabled={!editing}
                />
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Achievements */}
      <div className="achievement-card">

        <div className="profile-card-title">
          <Award size={21} />
          <h2>Achievements</h2>
        </div>

        <div className="achievement-grid">

          <div className="achievement-item">
            <div className="achievement-icon">
              🏆
            </div>
            <div>
              <h3>Consistent Learner</h3>
              <p>7 day learning streak</p>
            </div>
          </div>

          <div className="achievement-item">
            <div className="achievement-icon">
              🎯
            </div>
            <div>
              <h3>Goal Achiever</h3>
              <p>Completed 10 study goals</p>
            </div>
          </div>

          <div className="achievement-item">
            <div className="achievement-icon">
              📚
            </div>
            <div>
              <h3>Knowledge Builder</h3>
              <p>Completed 40 learning tasks</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;