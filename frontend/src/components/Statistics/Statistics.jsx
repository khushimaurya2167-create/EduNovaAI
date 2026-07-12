import "./Statistics.css";

function Statistics() {
  return (
    <section className="statistics">

      <h2>EduNova AI Impact</h2>

      <p className="subtitle">
        Helping Students Learn Smarter
      </p>

      <div className="stats-container">

        <div className="stat-card">
          <h1>10K+</h1>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h1>500+</h1>
          <p>Study Resources</p>
        </div>

        <div className="stat-card">
          <h1>24×7</h1>
          <p>AI Support</p>
        </div>

        <div className="stat-card">
          <h1>95%</h1>
          <p>Accuracy</p>
        </div>

      </div>

    </section>
  );
}

export default Statistics;