import React from 'react';
import { MessageSquare, Star } from 'lucide-react';
import { testimonialsData } from '../../data/mockData';
import styles from './Testimonials.module.css';

const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <div className={styles.header}>
        <div className={styles.badge}>
          <MessageSquare size={16} />
          TESTIMONIAL
        </div>
        <h2>What Parents Say</h2>
      </div>
      
      <div className={styles.container}>
        {testimonialsData.map((testimonial) => (
          <div key={testimonial.id} className={styles.testimonialCard}>
            <div className={styles.rating}>
              {[...Array(testimonial.rating)].map((_, index) => (
                <Star key={index} size={18} fill="#FFA726" className={styles.star} />
              ))}
            </div>
            <p>{testimonial.text}</p>
            <div className={styles.author}>
              <img src={testimonial.avatar} alt={testimonial.author} className={styles.avatar} />
              <div className={styles.authorInfo}>
                <h4>{testimonial.author}</h4>
                <p>{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;