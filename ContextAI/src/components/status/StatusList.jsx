import styles from './StatusList.module.css'

const StatusList = ({ statuses, onRefresh }) => {
  if (!statuses.length) {
    return <p className={styles.muted}>No ingestion jobs yet.</p>
  }

  return (
    <div className={styles.statusGrid}>
      {statuses.map((status) => (
        <article key={status.jobId} className={styles.statusCard}>
          <div>
            <p className={styles.eyebrow}>Job #{status.jobId.slice(0, 6)}</p>
            <h3 className={styles.statusTitle}>{status.status}</h3>
          </div>
          <p className={styles.muted}>Updated at {status.createdAt}</p>
          <button type="button" className={styles.refreshButton} onClick={() => onRefresh(status.jobId)}>
            Refresh status
          </button>
        </article>
      ))}
    </div>
  )
}

export default StatusList
