import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

const Navbar = () => (
  <nav className={styles.navbar}>
    <div className={styles.navbarContainer}>
      <NavLink to="/" className={styles.title}>ContextAI</NavLink>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <NavLink to="/upload" className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Upload
          </NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink to="/chat" className={({ isActive }) => (isActive ? styles.active : undefined)}>
            Chat
          </NavLink>
        </li>
      </ul>
    </div>
  </nav>
)

export default Navbar