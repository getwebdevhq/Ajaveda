import React from 'react';
import type { Metadata } from 'next';
import styles from '../policy.module.css';

export const metadata: Metadata = {
  title: 'Terms & Conditions | AJAVEDA',
  description: 'Review the terms of service governing your purchase of Ayurvedic wellness products and use of the AJAVEDA website.',
};

export default function TermsConditionsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Terms & Conditions</h1>
        <span className={styles.lastUpdated}>Last updated: June 15, 2026</span>
        
        <div className={styles.content}>
          <p>
            Welcome to AJAVEDA. This website is owned and operated by <strong>AJA HERBAL</strong>. Throughout the site, the terms "we", "us" and "our" refer to AJA HERBAL. By accessing our site and/or purchasing from us, you engage in our "Service" and agree to be bound by the following terms and conditions.
          </p>

          <h2>1. Online Store Terms</h2>
          <p>
            By agreeing to these Terms, you represent that you are at least the age of majority in your state or province of residence. You may not use our products for any unauthorized or illegal purpose, nor violate any laws in your jurisdiction.
          </p>

          <h2>2. Products and Pricing</h2>
          <p>
            We reserve the right to modify prices for our products at any time without notice. We also reserve the right to limit the sales of our products or Services to any person, geographic region, or jurisdiction. 
          </p>
          <p>
            All descriptions of products or product pricing are subject to change at any time without notice, at our sole discretion. We do not warrant that the quality of any products, services, or information purchased by you will meet your specific expectations, though we strive for standard purity.
          </p>

          <h2>3. Accuracy of Billing and Account Information</h2>
          <p>
            We reserve the right to refuse any order you place with us. In the event that we make a change to or cancel an order, we may attempt to notify you by contacting the email and/or billing address/phone number provided at the time the order was made. You agree to provide current, complete, and accurate purchase and account information for all purchases made at our store.
          </p>

          <h2>4. Accuracy of Information & Ayurvedic Advice</h2>
          <p>
            The information presented on this website (including assessment results and lifestyle tips) is intended for educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. 
          </p>
          <p>
            Our formulations are certified under the AYUSH Ministry guidelines to support metabolic, digestive, joint, or hair health, but are not intended to diagnose, treat, prevent, or cure any chronic disease. Always consult an Ayurvedic physician or medical doctor before starting any new wellness protocol.
          </p>

          <h2>5. Prohibited Uses</h2>
          <p>
            In addition to other prohibitions set forth in the Terms, you are prohibited from using the site or its content: (a) for any unlawful purpose; (b) to solicit others to perform or participate in any unlawful acts; (c) to violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances; (d) to infringe upon or violate our intellectual property rights.
          </p>

          <h2>6. Governing Law</h2>
          <p>
            These Terms & Conditions and any separate agreements whereby we provide you Services shall be governed by and construed in accordance with the laws of India, with jurisdiction in Faridabad, Haryana.
          </p>

          <h2>7. Contact Information</h2>
          <p>
            Questions about the Terms & Conditions should be sent to us at <strong>ajaherbal1@gmail.com</strong>.
          </p>
        </div>
      </div>
    </main>
  );
}
