import { useState, useMemo } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import styles from './App.module.css'
import Navbar from './components/navbar/Navbar'
import HomePage from './pages/HomePage'
import UploadPage from './pages/UploadPage'
import ChatPage from './pages/ChatPage'

const initialStatus = []

function App() {
  const [selectedFiles, setSelectedFiles] = useState([])
  const [jobStatuses, setJobStatuses] = useState(initialStatus)
  const [chatHistory, setChatHistory] = useState([
    { role: 'system', content: 'ContextAI is ready. Ask anything about your uploaded docs.' },
  ])
  const [isUploading, setIsUploading] = useState(false)
  const [message, setMessage] = useState('')

  const formattedStatuses = useMemo(
    () =>
      jobStatuses.map((status) => ({
        ...status,
        createdAt: status.createdAt ? new Date(status.createdAt).toLocaleTimeString() : '--',
      })),
    [jobStatuses],
  )

  const handleFileChange = (event) => {
    setSelectedFiles(Array.from(event.target.files ?? []))
  }

  const handleUpload = async () => {
    if (!selectedFiles.length) return
    setIsUploading(true)
    const formData = new FormData()
    selectedFiles.forEach((file) => formData.append('file', file))

    try {
      const response = await fetch('/api/upload', { method: 'POST', body: formData })
      const result = await response.json()
      setJobStatuses((prev) => [result, ...prev])
      setSelectedFiles([])
    } catch (error) {
      console.error('Upload failed', error)
    } finally {
      setIsUploading(false)
    }
  }

  const handleCheckStatus = async (jobId) => {
    try {
      const response = await fetch(`/api/ingestion/status/${jobId}`)
      const result = await response.json()
      setJobStatuses((prev) => prev.map((status) => (status.jobId === jobId ? result : status)))
    } catch (error) {
      console.error('Status check failed', error)
    }
  }

  const handleSendMessage = async () => {
    if (!message.trim()) return
    const userMessage = { role: 'user', content: message }
    setChatHistory((prev) => [...prev, userMessage])
    setMessage('')

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: userMessage.content,
      })
      const answer = await response.text()
      setChatHistory((prev) => [...prev, { role: 'assistant', content: answer }])
    } catch (error) {
      console.error('Chat request failed', error)
      setChatHistory((prev) => [...prev, { role: 'assistant', content: 'Something went wrong.' }])
    }
  }

  return (
    <div className={styles.appShell}>
      <Navbar />
      <div className={styles.content}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/upload"
            element={
              <UploadPage
                latestStatus={formattedStatuses[0]}
                selectedFiles={selectedFiles}
                isUploading={isUploading}
                onFileChange={handleFileChange}
                onUpload={handleUpload}
                onClearLog={() => setJobStatuses([])}
                statuses={formattedStatuses}
                onRefreshStatus={handleCheckStatus}
              />
            }
          />
          <Route
            path="/chat"
            element={
              <ChatPage
                chatHistory={chatHistory}
                message={message}
                onMessageChange={setMessage}
                onSendMessage={handleSendMessage}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
