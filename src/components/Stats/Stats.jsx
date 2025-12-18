import React from 'react';
import { Play, Users, GraduationCap, School, Award } from 'lucide-react';
import { statsData } from '../../data/mockData';
import styles from './Stats.module.css';

const iconMap = {
  Users: Users,
  GraduationCap: GraduationCap,
  School: School,
  Award: Award
};

const Stats = () => {
  const icons = ['Users', 'GraduationCap', 'School', 'Award'];
  
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        <div className={styles.videoSection}>
          <div className={styles.videoWrapper}>
            <img src="https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/59q04spf_WhatsApp%20Image%202025-12-14%20at%2021.11.11.jpeg" alt="Kids learning" />
            <button className={styles.playButton}>
              <Play size={28} fill="currentColor" />
            </button>
          </div>
        </div>
        
        <div className={styles.statsGrid}>
          {statsData.map((stat, index) => {
            const IconComponent = iconMap[icons[index]];
            return (
              <div key={stat.id} className={styles.statCard}>
                <div className={styles.iconWrapper}>
                  <IconComponent size={40} />
                </div>
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;