import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import Home from './components/pages/Home'
import Summarizer from './components/pages/Summarizer'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />
      case 'summarizer':
        return <Summarizer />
      default:
        return <Home setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="app">
        <main>
          {renderPage()}
        </main>
      </div>
    </>
  )
}

export default App
