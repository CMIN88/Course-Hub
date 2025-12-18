import React from 'react';
import { Lightbulb, Check } from 'lucide-react';
import { whyChooseData } from '../../data/mockData';
import styles from './WhyChoose.module.css';

const WhyChoose = () => {
  return (
    <section className={styles.whyChoose}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <Lightbulb size={16} />
            WHY CHOOSE US
          </div>
          <h2>{whyChooseData.title}</h2>
          <p>{whyChooseData.description}</p>
          <div className={styles.featuresList}>
            {whyChooseData.features.map((feature, index) => (
              <div key={index} className={styles.featureItem}>
                <Check className={styles.checkIcon} size={20} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          <button className={styles.ctaButton}>Find Events</button>
        </div>
        
        <div className={styles.imageSection}>
          <div className={styles.imageWrapper}>
            <img src="https://customer-assets.emergentagent.com/job_edu-portal-react-1/artifacts/fwg9llu7_WhatsApp%20Image%202025-12-14%20at%2021.11.10.jpeg" alt="Happy child learning" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;