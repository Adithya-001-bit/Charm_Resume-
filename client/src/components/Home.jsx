// components/Home.jsx
import "./Home.css";

function Home({ onStart }) {
  const features = [
    {
      icon: "🤖",
      title: "Dual Analysis Engine",
      description: "Combining spaCy NLP with Groq AI for comprehensive resume evaluation"
    },
    {
      icon: "⚡",
      title: "Instant Feedback",
      description: "Get detailed insights about your strengths and areas for improvement in seconds"
    },
    {
      icon: "🎯",
      title: "Skill Extraction",
      description: "Automatically identifies technical skills and action verbs from your resume"
    },
    {
      icon: "📊",
      title: "ATS Optimization",
      description: "Score and optimize your resume for Applicant Tracking Systems"
    },
    {
      icon: "🔍",
      title: "Deep Analysis",
      description: "In-depth review of content, structure, and keyword optimization"
    },
    {
      icon: "🚀",
      title: "Career Ready",
      description: "Get actionable recommendations to make your resume stand out"
    }
  ];

  const stats = [
    { value: "10K+", label: "Resumes Analyzed" },
    { value: "95%", label: "User Satisfaction" },
    { value: "3x", label: "Interview Callbacks" },
    { value: "24/7", label: "AI Powered" }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">✨ AI-Powered Resume Analysis</div>
          <h1 className="hero-title">
            Transform Your Resume Into
            <span className="gradient-text"> Interview Magnet</span>
          </h1>
          <p className="hero-subtitle">
            Get instant, professional feedback using advanced NLP and AI technology. 
            Stand out from the crowd with an optimized, ATS-friendly resume.
          </p>
          <div className="hero-actions">
            <button onClick={onStart} className="primary-btn">
              <span>🚀</span>
              Analyze Your Resume Now
            </button>
            <button className="secondary-btn">
              <span>▶</span>
              Watch Demo
            </button>
          </div>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-card">
            <div className="floating-elements">
              <div className="float-element" style={{ top: '20%', left: '10%' }}>📄</div>
              <div className="float-element" style={{ top: '50%', right: '10%' }}>✨</div>
              <div className="float-element" style={{ bottom: '20%', left: '20%' }}>📊</div>
              <div className="float-element" style={{ bottom: '30%', right: '20%' }}>🎯</div>
            </div>
            <div className="demo-score-card">
              <div className="demo-score-header">
                <span>Resume Score</span>
                <span className="demo-score-value">92</span>
              </div>
              <div className="demo-progress-bar">
                <div className="demo-progress-fill" style={{ width: '92%' }}></div>
              </div>
              <div className="demo-tags">
                <span className="demo-tag">Python</span>
                <span className="demo-tag">React</span>
                <span className="demo-tag">AWS</span>
                <span className="demo-tag">+5</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>Powerful Features for Your Success</h2>
          <p>Everything you need to create a standout resume</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Three simple steps to a better resume</p>
        </div>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-icon">📤</div>
            <h3>Upload Resume</h3>
            <p>Upload your PDF, DOC, or DOCX file securely</p>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-icon">⚡</div>
            <h3>AI Analysis</h3>
            <p>Our dual-engine analyzes content and structure</p>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-icon">📊</div>
            <h3>Get Results</h3>
            <p>Receive detailed feedback and actionable insights</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Resume?</h2>
          <p>Join thousands of professionals who've improved their resumes with Charm Resume</p>
          <button onClick={onStart} className="cta-btn">
            <span>✨</span>
            Get Started Now - It's Free
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;