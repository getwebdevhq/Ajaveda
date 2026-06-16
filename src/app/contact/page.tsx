import React from 'react';
import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import styles from './page.module.css';
import ContactForm from './ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | AJAVEDA',
  description: 'Reach AJAVEDA customer support via email, phone, or WhatsApp. Visit our Faridabad headquarters or request wellness assistance.',
};

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <div className="container">
        
        <h1 className={styles.title}>Contact Our Team</h1>
        <p className={styles.subtitle}>
          Have queries regarding your order, shipping details, or our blood-group metabolic protocols? Write to us, or consult our Ayurvedic care desk.
        </p>

        <div className={styles.grid}>
          
          {/* Left: Info Column */}
          <div className={styles.infoColumn}>
            
            <div className={styles.infoCard}>
              
              <div className={styles.infoItem}>
                <MapPin className={styles.infoIcon} size={24} />
                <div>
                  <h4 className={styles.infoTitle}>Physical Address</h4>
                  <p className={styles.infoDetail}>
                    AJA HERBAL
                    <br />
                    Faridabad, Haryana, 121004, India
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <Phone className={styles.infoIcon} size={24} />
                <div>
                  <h4 className={styles.infoTitle}>Call / WhatsApp</h4>
                  <p className={styles.infoDetail}>+91-78383 11988</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <Mail className={styles.infoIcon} size={24} />
                <div>
                  <h4 className={styles.infoTitle}>Email Support</h4>
                  <p className={styles.infoDetail}>ajaherbal1@gmail.com</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <Clock className={styles.infoIcon} size={24} />
                <div>
                  <h4 className={styles.infoTitle}>Ayurvedic physician Hours</h4>
                  <p className={styles.infoDetail}>
                    Monday to Saturday: 10:00 AM – 6:00 PM IST
                    <br />
                    Sunday: Closed (WhatsApp queries queued)
                  </p>
                </div>
              </div>

            </div>

            {/* WhatsApp CTA */}
            <a 
              href="https://api.whatsapp.com/send/?phone=917838311988&text=Hello%21%20I%20have%20a%20question%20about%20AJAVEDA%20personalization."
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.whatsappButton}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.758.459 3.473 1.332 4.984L2 22l5.166-1.355c1.459.797 3.102 1.219 4.846 1.219h.004c5.502 0 9.984-4.482 9.984-9.988 0-2.66-1.035-5.16-2.914-7.039A9.924 9.924 0 0 0 12.012 2zm5.797 13.918c-.246.695-1.43 1.277-1.961 1.348-.484.062-.977.297-3.086-.535-2.543-1.004-4.148-3.586-4.273-3.754-.125-.168-1.023-1.36-1.023-2.59 0-1.23.645-1.836.875-2.09.23-.254.504-.316.672-.316.168 0 .336.004.48.012.152.008.355-.062.559.426.207.496.711 1.734.773 1.86.063.125.106.273.02.445-.086.172-.133.277-.266.43-.133.156-.281.348-.402.469-.137.133-.281.277-.121.55.16.27.711 1.172 1.523 1.895.836.746 1.543.977 1.762 1.082.219.105.348.086.477-.063.129-.148.555-.648.703-.871.148-.223.297-.184.504-.106.207.078 1.316.621 1.543.734.227.113.379.168.434.262.055.094.055.547-.191 1.242z"/>
              </svg>
              <span>Instant Chat on WhatsApp</span>
            </a>

          </div>

          {/* Right: Form Column */}
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Send Us a Message</h3>
            <ContactForm />
          </div>

        </div>

      </div>
    </main>
  );
}
