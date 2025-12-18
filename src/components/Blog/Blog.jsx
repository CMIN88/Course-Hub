import React from 'react';
import { BookOpen, Calendar, MessageCircle } from 'lucide-react';
import { blogsData } from '../../data/mockData';
import styles from './Blog.module.css';

const Blog = () => {
  return (
    <section className={styles.blog} id="blog">
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.badge}>
            <BookOpen size={16} />
            EXPLORE NEWSLETTER
          </div>
          <h2>Most Popular Post.</h2>
        </div>
        <button className={styles.viewAllButton}>All Blog Post</button>
      </div>
      
      <div className={styles.container}>
        {blogsData.map((blog) => (
          <div key={blog.id} className={styles.blogCard}>
            <div className={styles.imageWrapper}>
              <img src={blog.image} alt={blog.title} />
            </div>
            <div className={styles.content}>
              <div className={styles.meta}>
                <div className={styles.metaItem}>
                  <Calendar size={14} />
                  <span>{blog.date}</span>
                </div>
                <div className={styles.metaItem}>
                  <MessageCircle size={14} />
                  <span>Comment ({blog.comments})</span>
                </div>
              </div>
              <h3>{blog.title}</h3>
              <button className={styles.readMore}>Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;