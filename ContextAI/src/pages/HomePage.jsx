import { NavLink } from 'react-router-dom'
import HeroPanel from '../components/hero/HeroPanel'
import styles from './HomePage.module.css'

const HomePage = () => (
  <div className={styles.page}>
    <HeroPanel showStatus={false} />
    <section className={styles.description}>
      <p className={styles.tag}>RAG ENGINE FOR TEAMS</p>
      <h2>Bring every SOP, playbook, and research deck into one honest assistant.</h2>
      <p>
        ContextAI ingests your PDFs, slides, and plaintext files, chunks them with PGVector, and chats using your
        documents only. No hallucinations, no vendor lock, and it runs entirely on your infrastructure.
      </p>
      <ul>
        <li>Upload unlimited PDF/TXT bundles up to 50MB each.</li>
        <li>Search via semantic recall tuned for llama3.2 models.</li>
        <li>Ground answers with citations from your private corpus.</li>
      </ul>
      <div className={styles.actions}>
        <NavLink to="/upload">Start uploading</NavLink>
        <NavLink to="/chat" className={styles.secondaryLink}>
          Jump to chat
        </NavLink>
      </div>
    </section>
  </div>
)

export default HomePage
