import React from 'react';
import { Search, User, Menu, Clock, MapPin } from 'lucide-react';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <div className={styles.topBarContent}>
          <div className={styles.topBarItem}>
            <Clock size={16} />
            <span>Mon-Fri: 8:00am - 8:00pm</span>
          </div>
          <div className={styles.topBarItem}>
            <MapPin size={16} />
            <span>Melbone, VIC 3000, Australia</span>
          </div>
        </div>
      </div>
      <nav className={styles.nav}>
        <a href="/" className={styles.logo}>
          <img 
            src="/images/logo.png" 
            alt="Edunity Logo" 
            className={styles.logoImage}
          />
        </a>
        
        <ul className={styles.navLinks}>
          <li><a href="#home" className={styles.navLink}>Home</a></li>
          <li><a href="#about" className={`${styles.navLink} ${styles.hasDropdown}`}>About Us</a></li>
          <li><a href="#courses" className={`${styles.navLink} ${styles.hasDropdown}`}>Courses</a></li>
          <li><a href="#pages" className={`${styles.navLink} ${styles.hasDropdown}`}>Pages</a></li>
          <li><a href="#blog" className={`${styles.navLink} ${styles.hasDropdown}`}>Blog</a></li>
          <li><a href="#contact" className={styles.navLink}>Contact</a></li>
        </ul>

        <div className={styles.navActions}>
          <button className={styles.iconButton} aria-label="Search">
            <Search size={20} />
          </button>
          <button className={styles.iconButton} aria-label="User">
            <User size={20} />
          </button>
          <button className={styles.ctaButton}>Contact</button>
          <button className={styles.mobileMenuButton} aria-label="Menu">
            <Menu size={24} />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;