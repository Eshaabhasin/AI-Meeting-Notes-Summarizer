import './Navbar.css'

function Navbar({ currentPage, setCurrentPage }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="nav-brand">
          <h2>🤖 AI Meeting Summarizer</h2>
        </div>
        <div className="nav-links">
          <button 
            className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
            onClick={() => setCurrentPage('home')}
          >
            Home
          </button>
          <button 
            className={currentPage === 'summarizer' ? 'nav-link active' : 'nav-link'}
            onClick={() => setCurrentPage('summarizer')}
          >
            Summarizer
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar