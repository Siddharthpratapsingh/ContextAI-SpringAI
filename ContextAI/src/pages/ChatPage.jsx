import ChatPanel from '../components/chat/ChatPanel'
import styles from './ChatPage.module.css'

const ChatPage = ({ chatHistory, message, onMessageChange, onSendMessage }) => (
  <div className={styles.page}>
    <h1 className={styles.heading}>Chat</h1>
    <p className={styles.sub}>Ask questions grounded in your uploaded documents.</p>
    <ChatPanel
      chatHistory={chatHistory}
      message={message}
      onMessageChange={onMessageChange}
      onSendMessage={onSendMessage}
    />
  </div>
)

export default ChatPage
