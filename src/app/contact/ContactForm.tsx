'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import styles from './page.module.css';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      // Form action mockup
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  if (submitted) {
    return (
      <div className={styles.successState}>
        <CheckCircle2 size={48} className={styles.successIcon} />
        <h3>Message Sent Successfully</h3>
        <p>Thank you for writing to AJAVEDA. Our Ayurvedic wellness guides will review your query and reply within 24 to 48 business hours.</p>
        <button onClick={() => setSubmitted(false)} className={styles.btnReset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputGroup}>
        <label htmlFor="name">Full Name</label>
        <input 
          type="text" 
          id="name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="E.g., Rajesh Kumar" 
          required 
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="email">Email Address</label>
        <input 
          type="email" 
          id="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="E.g., rajesh@gmail.com" 
          required 
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="message">Your Message / Health Concern</label>
        <textarea 
          id="message" 
          rows={5} 
          value={message} 
          onChange={(e) => setMessage(e.target.value)} 
          placeholder="Let us know your query or primary wellness goals..." 
          required 
        />
      </div>

      <button type="submit" className={styles.btnSubmit}>
        <span>Send Message</span>
        <Send size={16} />
      </button>
    </form>
  );
}
