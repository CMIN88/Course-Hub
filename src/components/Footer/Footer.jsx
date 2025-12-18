import React, { useState } from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { footerData } from '../../data/mockData';
import styles from './Footer.module.css';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribing email:', email);
    setEmail('');
  };

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.contactBar}>
        <div className={styles.contactGrid}>
          <div className={styles.contactItem}>
            <div className={styles.iconWrapper}>
              <MapPin size={24} />
            </div>
            <div className={styles.contactInfo}>
              <h4>Address</h4>
              <p>{footerData.contact.address}</p>
            </div>
          </div>
          
          <div className={styles.contactItem}>
            <div className={styles.iconWrapper}>
              <Phone size={24} />
            </div>
            <div className={styles.contactInfo}>
              <h4>Phone</h4>
              <p>{footerData.contact.phone}</p>
            </div>
          </div>
          
          <div className={styles.contactItem}>
            <div className={styles.iconWrapper}>
              <Mail size={24} />
            </div>
            <div className={styles.contactInfo}>
              <h4>Email</h4>
              <p>{footerData.contact.email}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.mainFooter}>
        <div className={styles.footerGrid}>
          <div className={styles.footerColumn}>
            <div className={styles.logo}>
              <div className={styles.logoIcon}></div>
              <span>{footerData.logo}</span>
            </div>
            <p>{footerData.description}</p>
            <div className={styles.socialLinks}>
              <div className={styles.socialLink}>
                <Facebook size={18} />
              </div>
              <div className={styles.socialLink}>
                <Twitter size={18} />
              </div>
              <div className={styles.socialLink}>
                <Instagram size={18} />
              </div>
              <div className={styles.socialLink}>
                <Linkedin size={18} />
              </div>
            </div>
          </div>
          
          <div className={styles.footerColumn}>
            <h3>Our Services:</h3>
            <ul className={styles.servicesList}>
              {footerData.services.map((service, index) => (
                <li key={index}>
                  <a href="#">{service}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className={styles.footerColumn}>
            <h3>Gallery</h3>
            <div className={styles.gallery}>
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className={styles.galleryItem}>
                  <img src={`https://i.pravatar.cc/150?img=${item + 20}`} alt={`Gallery ${item}`} />
                </div>
              ))}
            </div>
          </div>
          
          <div className={styles.footerColumn}>
            <h3>Subscribe</h3>
            <p>Enter your email:</p>
            <form className={styles.subscribeForm} onSubmit={handleSubscribe}>
              <input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className={styles.subscribeButton}>Subscribe Now</button>
            </form>
          </div>
        </div>
        
        <div className={styles.copyright}>
          Copyright © 2024 <span>{footerData.logo}</span> || All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;