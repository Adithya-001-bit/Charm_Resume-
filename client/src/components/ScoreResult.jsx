// components/ScoreResult.js
import { useState } from "react";
import "./ScoreResult.css";

function ScoreResult({ result, onRestart }) {
  const [activeTab, setActiveTab] = useState("nlp");
  
  if (!result) return null;

  const { 
    score, 
    strengths, 
    improvements, 
    skills_found = [],
    verbs_found = [],
    ai_strengths = [],
    ai_improvements = [],
    ai_score = null,
    ai_model = "Groq AI",
    ai_review = null
  } = result;

  // Get score color and message
  const getScoreInfo = (scoreValue) => {
    if (scoreValue >= 80) return { color: "#10b981", text: "Excellent!", message: "Outstanding resume! Ready for top opportunities." };
    if (scoreValue >= 60) return { color: "#f59e0b", text: "Good!", message: "Solid foundation. A few improvements will make it exceptional." };
    if (scoreValue >= 40) return { color: "#f97316", text: "Needs Work", message: "Good start! Let's strengthen key areas." };
    return { color: "#ef4444", text: "Needs Improvement", message: "Don't worry! We'll help you transform it." };
  };

  const nlpInfo = getScoreInfo(score);
  const aiInfo = ai_score ? getScoreInfo(ai_score) : null;

  // Score Gauge Component
  const ScoreGauge = ({ value, color, size = "medium" }) => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (value / 100) * circumference;
    
    return (
      <div className={`gauge-container ${size}`}>
        <svg className="gauge" viewBox="0 0 120 120">
          <circle
            className="gauge-bg"
            cx="60"
            cy="60"
            r="54"
            stroke="#e2e8f0"
            strokeWidth="12"
            fill="none"
          />
          <circle
            className="gauge-fill"
            cx="60"
            cy="60"
            r="54"
            stroke={color}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 60 60)"
          />
        </svg>
        <div className="gauge-value">
          <span style={{ color }}>{value}</span>
          <small>/100</small>
        </div>
      </div>
    );
  };

  return (
    <section className="result-container">
      {/* Header with Score Summary */}
      <div className="result-header">
        <h2>Resume Analysis Report</h2>
        <p className="result-date">
          Analyzed on {new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>

      {/* Score Overview Cards */}
      <div className="score-overview">
        {/* NLP Score Card */}
        <div className="score-card">
          <div className="score-card-header">
            <span className="score-label">NLP Analysis</span>
            <span className="score-badge">spaCy</span>
          </div>
          <ScoreGauge value={score} color={nlpInfo.color} />
          <div className="score-meta">
            <h4 className="score-status" style={{ color: nlpInfo.color }}>{nlpInfo.text}</h4>
            <p className="score-message">{nlpInfo.message}</p>
          </div>
        </div>

        {/* AI Score Card (if available) */}
        {ai_score && (
          <div className="score-card">
            <div className="score-card-header">
              <span className="score-label">AI Analysis</span>
              <span className="score-badge ai-badge">{ai_model}</span>
            </div>
            <ScoreGauge value={ai_score} color={aiInfo.color} />
            <div className="score-meta">
              <h4 className="score-status" style={{ color: aiInfo.color }}>{aiInfo.text}</h4>
              <p className="score-message">{aiInfo.message}</p>
            </div>
          </div>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="analysis-tabs">
        <button 
          className={`tab-btn ${activeTab === 'nlp' ? 'active' : ''}`}
          onClick={() => setActiveTab('nlp')}
        >
          📊 NLP Analysis
        </button>
        <button 
          className={`tab-btn ${activeTab === 'ai' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai')}
          disabled={!ai_strengths.length && !ai_improvements.length}
        >
          🤖 AI Insights
        </button>
        <button 
          className={`tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}
        >
          🎯 Skills Found
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* NLP Analysis Tab */}
        {activeTab === 'nlp' && (
          <div className="analysis-grid">
            <div className="analysis-section strengths-section">
              <div className="section-header">
                <span className="section-icon">✅</span>
                <h3>Key Strengths</h3>
              </div>
              <ul className="strengths-list">
                {strengths.map((item, index) => (
                  <li key={index}>
                    <span className="bullet">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="analysis-section improvements-section">
              <div className="section-header">
                <span className="section-icon">📈</span>
                <h3>Areas for Improvement</h3>
              </div>
              <ul className="improvements-list">
                {improvements.map((item, index) => (
                  <li key={index}>
                    <span className="bullet">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* AI Insights Tab */}
        {activeTab === 'ai' && (
          <div className="analysis-grid">
            {ai_strengths.length > 0 && (
              <div className="analysis-section strengths-section">
                <div className="section-header">
                  <span className="section-icon">🤖</span>
                  <h3>AI-Identified Strengths</h3>
                </div>
                <ul className="strengths-list">
                  {ai_strengths.map((item, index) => (
                    <li key={index}>
                      <span className="bullet">✨</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {ai_improvements.length > 0 && (
              <div className="analysis-section improvements-section">
                <div className="section-header">
                  <span className="section-icon">💡</span>
                  <h3>AI Suggestions</h3>
                </div>
                <ul className="improvements-list">
                  {ai_improvements.map((item, index) => (
                    <li key={index}>
                      <span className="bullet">💭</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {ai_review && (
              <div className="ai-review-box">
                <h4>Detailed AI Review</h4>
                <p>{ai_review}</p>
              </div>
            )}
          </div>
        )}

        {/* Skills Found Tab */}
        {activeTab === 'skills' && (
          <div className="skills-section">
            <div className="skills-grid">
              {skills_found.length > 0 && (
                <div className="skill-category">
                  <h4>Technical Skills</h4>
                  <div className="skill-tags">
                    {skills_found.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {verbs_found.length > 0 && (
                <div className="skill-category">
                  <h4>Action Verbs</h4>
                  <div className="skill-tags">
                    {verbs_found.map((verb, index) => (
                      <span key={index} className="skill-tag verb-tag">
                        {verb}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button onClick={onRestart} className="restart-btn">
          <span>↺</span> Analyze Another Resume
        </button>
        <button className="export-btn" onClick={() => window.print()}>
          <span>📄</span> Export Report
        </button>
      </div>
    </section>
  );
}

export default ScoreResult;