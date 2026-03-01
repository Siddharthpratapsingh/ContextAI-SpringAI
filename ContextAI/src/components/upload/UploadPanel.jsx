import StatusList from '../status/StatusList'
import styles from './UploadPanel.module.css'

const UploadPanel = ({
  selectedFiles,
  isUploading,
  onFileChange,
  onUpload,
  onClearLog,
  statuses,
  onRefreshStatus,
}) => {
  const selectedLabel = selectedFiles.length
    ? `${selectedFiles.length} file${selectedFiles.length > 1 ? 's' : ''} selected`
    : 'Drop PDFs or TXT here'

  return (
    <section className={styles.panel} id="upload">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Document ingestion</p>
          <h2 className={styles.title}>Upload knowledge</h2>
        </div>
        <button type="button" className={styles.ghost} onClick={onClearLog}>
          Clear log
        </button>
      </header>

      <div className={styles.uploader}>
        <label className={styles.dropzone}>
          <input type="file" multiple onChange={onFileChange} />
          <span>{selectedLabel}</span>
        </label>
        <button
          type="button"
          className={styles.primaryButton}
          disabled={!selectedFiles.length || isUploading}
          onClick={onUpload}
        >
          {isUploading ? 'Uploading…' : 'Start ingestion'}
        </button>
      </div>

      <StatusList statuses={statuses} onRefresh={onRefreshStatus} />
    </section>
  )
}

export default UploadPanel
