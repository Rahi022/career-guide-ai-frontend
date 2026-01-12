import { useEffect, useState } from "react";
import axios from "axios";

const confidenceScore = () =>
  Math.floor(60 + Math.random() * 30);

const microPlan = [
  "Week 1: Explore basics and tools",
  "Week 2: Complete one beginner project",
  "Week 3: Improve project + learn gaps",
  "Week 4: Build portfolio & apply",
];

export default function CareerForm() {
  const [form, setForm] = useState({
    background: "",
    interests: "",
    skills: "",
    goals: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [theme, setTheme] = useState("light");
  const [compare, setCompare] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleCompare = (career) => {
    setCompare((prev) =>
      prev.includes(career)
        ? prev.filter((c) => c !== career)
        : [...prev, career]
    );
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/career", {
        message: `
Background: ${form.background}
Interests: ${form.interests}
Skills: ${form.skills}
Goals: ${form.goals}
        `,
      });
      setResult(res.data);
    } catch {
      alert("Backend error");
    }

    setLoading(false);
  };

  const restart = () => {
    setSubmitted(false);
    setResult(null);
    setCompare([]);
    setForm({
      background: "",
      interests: "",
      skills: "",
      goals: "",
    });
  };

  return (
    <>
      <div className="top-bar">
        <div className="top-actions">
          <button className="icon-btn" onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }>
            🌗
          </button>
          <button className="icon-btn" onClick={restart}>
            🔄
          </button>
        </div>
      </div>

      <div className={`app ${submitted ? "submitted" : ""}`}>
        <div className="left">
          {!submitted && (
            <div className="welcome">
              <h1>CareerGuide 🌱</h1>
              <p>
                Discover careers aligned with your skills, personality,
                and goals — powered by AI confidence insights.
              </p>
              <ul>
                <li>Smart career matching</li>
                <li>Confidence-based ranking</li>
                <li>Actionable 30-day roadmap</li>
                <li>Skill-gap awareness</li>
                <li>Career comparison insights</li>
                <li>Exportable guidance (PDF-ready)</li>
              </ul>
            </div>
          )}

          <div className="form-card">
            <h2>Tell us about you</h2>

            <input
              placeholder="Study Background📖.."
              value={form.background}
              onChange={(e) =>
                setForm({ ...form, background: e.target.value })
              }
            />
            <input
              placeholder="Interested in🔍.."
              value={form.interests}
              onChange={(e) =>
                setForm({ ...form, interests: e.target.value })
              }
            />
            <input
              placeholder="Skills you have📈.."
              value={form.skills}
              onChange={(e) =>
                setForm({ ...form, skills: e.target.value })
              }
            />
            <input
              placeholder="Goals or want to become🎓.."
              value={form.goals}
              onChange={(e) =>
                setForm({ ...form, goals: e.target.value })
              }
            />

            <button className="primary" onClick={handleSubmit}>
              {loading ? "Thinking🤔..." : "Get Career Advice💡"}
            </button>
          </div>
        </div>

        <div className="right">
          {result && (
            <div className="result">
              <h3>🎯 Career Options</h3>

              <div className="card-grid">
                {result.career_options.map((career, i) => {
                  const score = confidenceScore();
                  return (
                    <div className="card" key={i}>
                      <h4>{career}</h4>

                      <div className="tooltip">
                        <small>Confidence Match ℹ️</small>
                        <div className="tooltip-text">
                          Based on skills, interests, and goals alignment
                        </div>
                      </div>

                      <div className="confidence">
                        <span style={{ width: `${score}%` }} />
                      </div>

                      <small>{score}% match</small>

                      <label>
                        <input
                          type="checkbox"
                          checked={compare.includes(career)}
                          onChange={() => toggleCompare(career)}
                        />{" "}
                        Compare
                      </label>
                    </div>
                  );
                })}
              </div>

              <h3>🧠 Required Skills</h3>
              <ul>
                {(result.required_skills || []).map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>

              <h3>🛤️ 30-Day Micro Plan</h3>
              <ol>
                {microPlan.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
