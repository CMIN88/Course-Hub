import React from 'react';
import { School, GraduationCap, MapPin } from 'lucide-react';
import { featuresData } from '../../data/mockData';
import styles from './Features.module.css';

const iconMap = {
  School: School,
  GraduationCap: GraduationCap,
  MapPin: MapPin
};

const Features = () => {
  const icons = ['School', 'GraduationCap', 'MapPin'];
  
  return (
    <section className={styles.features}>
      <div className={styles.container}>
        {featuresData.map((feature, index) => {
          const IconComponent = iconMap[icons[index]];
          return (
            <div 
              key={feature.id} 
              className={`${styles.featureCard} ${feature.highlighted ? styles.highlighted : ''}`}
            >
              <div className={styles.iconWrapper}>
                <IconComponent size={36} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;