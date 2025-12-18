import React from 'react';
import { Play } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero} id="home">
      {/* Background Images Layer */}
      <div className={styles.backgroundLayer}>
        {/* Birds on branches */}
        <img 
          src="/images/birds-background.png" 
          alt="Birds and nature" 
          className={styles.bgBirds}
        />
        
        {/* Children background */}
        <img 
          src="/images/children-background.png" 
          alt="Children playing" 
          className={styles.bgChildren}
        />
        
        {/* Decorative flowers */}
        <img 
          src="/images/flower-icon.png" 
          alt="Flower decoration" 
          className={styles.decorFlower1}
        />
        
        {/* Sun decoration */}
        <img 
          src="/images/sun-icon.png" 
          alt="Sun decoration" 
          className={styles.decorSun}
        />
      </div>
      
      <div className={styles.container}>
        <div className={styles.content}>
          <h1>The Best Place TO Learn And Play For Kids</h1>
          <p>Lorem Ipsum is dollar sit amnet, consectetetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          
          <div className={styles.actions}>
            <button className={styles.primaryButton}>Get Started</button>
            <button className={styles.secondaryButton}>
              <div className={styles.playIcon}>
                <Play size={20} fill="white" />
              </div>
              Watch Now
            </button>
          </div>
        </div>
        
        <div className={styles.imageSection}>
          {/* 5.8k Success Courses Badge */}
          <div className={`${styles.statCard} ${styles.statTop}`}>
            <div className={styles.flowerIcon}>
              <img 
                src="/images/flower-icon.png" 
                alt="Flower" 
                style={{ width: '40px', height: '40px' }}
              />
            </div>
            <div className={styles.statNumber}>5.8k</div>
            <div className={styles.statLabel}>Success Courses</div>
          </div>
          
          {/* 10k+ Student Badge */}
          <div className={`${styles.statCard} ${styles.statBottom}`}>
            <div className={styles.statNumber}>10k+</div>
            <div className={styles.statLabel}>Student</div>
            <div className={styles.avatarGroup}>
              <img src="https://i.pravatar.cc/40?img=1" alt="Student 1" />
              <img src="https://i.pravatar.cc/40?img=2" alt="Student 2" />
              <img src="https://i.pravatar.cc/40?img=3" alt="Student 3" />
              <img src="https://i.pravatar.cc/40?img=4" alt="Student 4" />
              <div className={styles.moreAvatar}>+</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;