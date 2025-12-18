import React from 'react';
import { Book, Check } from 'lucide-react';
import { aboutData } from '../../data/mockData';
import styles from './About.module.css';

const About = () => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.imageSection}>
          <div className={styles.studentBadge}>
            <h4>Happy</h4>
            <p>Student</p>
            <div className={styles.avatars}>
              <img src="https://i.pravatar.cc/150?img=8" alt="Student" />
              <img src="https://i.pravatar.cc/150?img=10" alt="Student" />
              <img src="https://i.pravatar.cc/150?img=15" alt="Student" />
              <img src="https://i.pravatar.cc/150?img=20" alt="Student" />
            </div>
          </div>
          <div className={styles.imagesGrid}>
            <div className={`${styles.imageWrapper} ${styles.large}`}>
              <img src="https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/acaab8l9_WhatsApp%20Image%202025-12-14%20at%2021.11.09.jpeg" alt="Student with toys" />
            </div>
            <div className={`${styles.imageWrapper} ${styles.tall}`}>
              <img src="https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/wj9061og_WhatsApp%20Image%202025-12-14%20at%2021.11.10%20%281%29.jpeg" alt="Happy student" />
            </div>
          </div>
        </div>
        
        <div className={styles.content}>
          <div className={styles.badge}>
            <Book size={16} />
            ABOUT US
          </div>
          <h2>
            {aboutData.title} <span className={styles.highlight}>{aboutData.highlight}</span>
          </h2>
          <p>{aboutData.description}</p>
          <div className={styles.featuresList}>
            {aboutData.features.map((feature, index) => (
              <div key={index} className={styles.featureItem}>
                <div className={styles.checkIcon}>
                  <Check size={16} />
                </div>
                <span>{feature}</span>
              </div>
            ))}
          </div>
          <button className={styles.ctaButton}>Discover More</button>
        </div>
      </div>
    </section>
  );
};

export default About;