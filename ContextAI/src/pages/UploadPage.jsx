import UploadPanel from '../components/upload/UploadPanel'
import StatusList from '../components/status/StatusList'
import styles from './UploadPage.module.css'

const UploadPage = ({
  latestStatus,
  selectedFiles,
  isUploading,
  onFileChange,
  onUpload,
  onClearLog,
  statuses,
  onRefreshStatus,
}) => (
  <div className={styles.page}>
    <h1 className={styles.heading}>Upload Documents</h1>
    <p className={styles.sub}>Ingest PDFs and text files into your knowledge base.</p>

    {latestStatus && (
      <div className={styles.statusBanner}>
        <span className={styles.statusLabel}>Latest job:</span>
        <span className={styles.statusValue}>{latestStatus.status}</span>
      </div>
    )}

    <UploadPanel
      selectedFiles={selectedFiles}
      isUploading={isUploading}
      onFileChange={onFileChange}
      onUpload={onUpload}
      onClearLog={onClearLog}
      statuses={statuses}
      onRefreshStatus={onRefreshStatus}
    />
  </div>
)

export default UploadPage
