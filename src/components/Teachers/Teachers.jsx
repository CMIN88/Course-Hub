import React from 'react';
import { Users, Share2 } from 'lucide-react';
import { teachersData } from '../../data/mockData';
import styles from './Teachers.module.css';

const Teachers = () => {
  return (
    <section className={styles.teachers}>
      <div className={styles.header}>
        <div className={styles.badge}>
          <Users size={16} />
          TEACHER
        </div>
        <h2>Meet Our Instructor</h2>
      </div>
      
      <div className={styles.container}>
        {teachersData.map((teacher) => (
          <div key={teacher.id} className={styles.teacherCard}>
            <div className={styles.imageWrapper}>
              <img src={teacher.image} alt={teacher.name} />
              <button className={styles.shareButton}>
                <Share2 size={20} />
              </button>
            </div>
            <div className={styles.info}>
              <h3>{teacher.name}</h3>
              <p>{teacher.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Teachers;