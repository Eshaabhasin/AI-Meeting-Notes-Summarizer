import { useState } from 'react'
import './Summarizer.css'

function Summarizer() {
  const [transcript, setTranscript] = useState('')
  const [instruction, setInstruction] = useState('')
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [recipients, setRecipients] = useState('')
  const [subject, setSubject] = useState('')
  const [emailLoading, setEmailLoading] = useState(false)

  const handleSummarize = async () => {
    if (!transcript.trim() || !instruction.trim()) {
      alert('Please provide both transcript and instruction')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('https://ai-meeting-notes-summarizer-1-e9eg.onrender.com/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript, instruction })
      })
      
      const data = await response.json()
      if (data.summary) {
        setSummary(data.summary)
      } else {
        alert('Failed to generate summary')
      }
    } catch (error) {
      alert('Error connecting to server')
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type === 'text/plain') {
      const reader = new FileReader()
      reader.onload = (e) => {
        setTranscript(e.target.result)
      }
      reader.readAsText(file)
    } else {
      alert('Please upload a text file (.txt)')
    }
  }

  const formatSummary = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // **bold**
      .replace(/\*(.*?)\*/g, '<em>$1</em>') // *italic*
      .replace(/^• (.+)$/gm, '<li>$1</li>') // bullet points
      .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>') // wrap bullets in ul
      .replace(/\n/g, '<br>') // line breaks
  }

  const handleSendEmail = async () => {
    if (!summary || !recipients.trim() || !subject.trim()) {
      alert('Please provide summary, recipients, and subject')
      return
    }

    setEmailLoading(true)
    try {
      const recipientList = recipients.split(',').map(email => email.trim())
      const response = await fetch('https://ai-meeting-notes-summarizer-1-e9eg.onrender.com/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipients: recipientList, subject, summary })
      })
      
      const data = await response.json()
      if (data.success) {
        alert('Email sent successfully!')
        setRecipients('')
        setSubject('')
      } else {
        alert('Failed to send email')
      }
    } catch (error) {
      alert('Error sending email')
    } finally {
      setEmailLoading(false)
    }
  }

  return (
    <div className="summarizer">
      <div className="main-container">
        <div className="left-panel">
          <h3>Input</h3>
          <div className="form-group">
            <label>Meeting Transcript</label>
            <div className="upload-section">
              <input
                type="file"
                accept=".txt"
                onChange={handleFileUpload}
                className="file-input"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="upload-btn">
                📁 Upload File
              </label>
              <span className="upload-text">or paste below</span>
            </div>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste your meeting transcript here..."
              rows={12}
            />
          </div>

          <div className="form-group">
            <label>Summarization Instruction</label>
            <input
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              placeholder="e.g., Summarize in bullet points for executives"
            />
          </div>

          <button 
            onClick={handleSummarize} 
            disabled={loading}
            className="primary-btn"
          >
            {loading ? 'Generating...' : 'Generate Summary'}
          </button>
        </div>

        <div className="right-panel">
          <h3>Output</h3>
          {summary ? (
            <>
              <div className="form-group">
                <label>Generated Summary (Editable)</label>
                <div
                  contentEditable
                  className="summary-editor"
                  dangerouslySetInnerHTML={{ __html: formatSummary(summary) }}
                  onInput={(e) => setSummary(e.target.textContent)}
                />
              </div>

              <div className="email-section">
                <h4>Share via Email</h4>
                <div className="email-form">
                  <input
                    type="text"
                    value={recipients}
                    onChange={(e) => setRecipients(e.target.value)}
                    placeholder="Recipients (comma-separated emails)"
                  />
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Email subject"
                  />
                  <button 
                    onClick={handleSendEmail} 
                    disabled={emailLoading}
                    className="secondary-btn"
                  >
                    {emailLoading ? 'Sending...' : 'Send Email'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="placeholder">
              <p>Generate a summary to see results here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Summarizer