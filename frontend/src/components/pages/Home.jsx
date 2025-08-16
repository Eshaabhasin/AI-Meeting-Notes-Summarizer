import './Home.css'

function Home({ setCurrentPage }) {
  return (
    <div className="home">
      <section className="hero">
        <h1>AI-Powered Meeting Notes Summarizer</h1>
        <p>Transform long meeting transcripts into concise, structured, and shareable summaries using AI</p>
        <button 
          className="cta-button"
          onClick={() => setCurrentPage('summarizer')}
        >
          Start Summarizing
        </button>
      </section>

      <section className="features">
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Easy Upload</h3>
            <p>Paste meeting transcripts directly or upload text files</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered</h3>
            <p>Custom instructions for tailored summaries</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✏️</div>
            <h3>Editable Results</h3>
            <p>Refine and customize generated summaries</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📧</div>
            <h3>One-Click Sharing</h3>
            <p>Send summaries via email instantly</p>
          </div>
        </div>
      </section>

      <section className="examples">
        <h2>Example Instructions</h2>
        <div className="example-list">
          <div className="example-item">"Summarize in bullet points for executives"</div>
          <div className="example-item">"Highlight only action items and deadlines"</div>
          <div className="example-item">"Convert into a professional email update"</div>
          <div className="example-item">"Extract key decisions and next steps"</div>
        </div>
      </section>
    </div>
  )
}

export default Home