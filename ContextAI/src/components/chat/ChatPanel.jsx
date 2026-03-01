import styles from './ChatPanel.module.css'

const ChatPanel = ({ chatHistory, message, onMessageChange, onSendMessage }) => (
  <section className={styles.panel} id="chat">
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>Context chat</p>
        <h2 className={styles.title}>Ask your corpus</h2>
        <p className={styles.subtitle}>llama3.2:1b · 2K ctx · ContextAI is ready.</p>
      </div>
    </header>

    <div className={styles.chatWindow}>
      {chatHistory.map((entry, index) => (
        <div key={index} className={`${styles.chatBubble} ${styles[entry.role] ?? ''}`}>
          <span>{entry.content}</span>
        </div>
      ))}
    </div>

    <div className={styles.chatInput}>
      <textarea
        value={message}
        onChange={(event) => onMessageChange(event.target.value)}
        placeholder="Ask something grounded in your uploaded docs…"
      />
      <button type="button" onClick={onSendMessage} disabled={!message.trim()}>
        Ask
      </button>
    </div>
  </section>
)

export default ChatPanel
