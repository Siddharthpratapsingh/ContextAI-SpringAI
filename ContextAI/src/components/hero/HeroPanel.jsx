import styles from './HeroPanel.module.css'

const HeroPanel = ({ latestStatus, showStatus = true }) => (
  <aside className={styles.hero}>
    <div>
      <p className={styles.eyebrow}>Context-aware RAG Studio</p>
      <h1 className={styles.title}>ContextAI</h1>
      <p className={styles.subhead}>
        Upload research papers, SOPs, or playbooks and interrogate them through an honest, grounded chat interface.
      </p>
    </div>
    {showStatus && (
      <div className={styles.statusCard}>
        <p className={styles.statusLabel}>STATUS</p>
        <p className={styles.statusValue}>{latestStatus?.status ?? 'IDLE'}</p>
        <p className={styles.muted}>Last job: {latestStatus?.jobId ?? '—'}</p>
      </div>
    )}
  </aside>
)

export default HeroPanel
