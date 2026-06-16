import React from 'react';
import type { Metadata } from 'next';
import styles from '../policy.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | AJAVEDA',
  description: 'Understand how AJAVEDA gathers, stores, processes, and protects your personal biometric and checkout information.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <span className={styles.lastUpdated}>Last updated: June 15, 2026</span>
        
        <div className={styles.content}>
          <p>
            At AJAVEDA, we are committed to protecting the privacy and security of your personal information. This Privacy Policy outlines how we collect, use, disclose, and protect the information you provide when accessing our website (ajaveda.com) and using our metabolic wellness assessment and ecommerce services.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect various types of information from you, including:</p>
          <ul>
            <li>
              <strong>1.1 Personal Information:</strong> We collect details that can be used to identify you, such as your name, email address, shipping address, billing address, phone number, and payment details. This information is necessary to process your orders and deliver products.
            </li>
            <li>
              <strong>1.2 Wellness Assessment Data:</strong> If you take our personalized wellness assessment, we collect responses regarding your health concerns, lifestyle, wellness goals, and blood group to compile your custom metabolic recommendation.
            </li>
            <li>
              <strong>1.3 Device and Usage Information:</strong> We collect non-personal analytics about how you interact with our site, including your IP address, browser type, device information, operating system, and page navigation patterns to optimize site performance.
            </li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the collected information for the following purposes:</p>
          <ul>
            <li><strong>2.1 Order Fulfillment:</strong> Processing transactions, preparing shipments, and managing deliveries.</li>
            <li><strong>2.2 Communication:</strong> Sending order confirmations, delivery updates, and responding to customer service inquiries.</li>
            <li><strong>2.3 Personalization:</strong> Tailoring our wellness blueprints, diets, and stack recommendations based on your bio-individual markers.</li>
            <li><strong>2.4 Marketing (With Consent):</strong> Notifying you about premium product updates, wellness articles, or special offers. You can opt out at any time.</li>
            <li><strong>2.5 Compliance:</strong> Conforming to applicable regulations, tax requirements, and manufacturing registries.</li>
          </ul>

          <h2>3. Information Sharing and Disclosure</h2>
          <p>
            We take precautions to protect your data. We do not sell, trade, or rent your personal information to third parties for their marketing purposes. We may share information with:
          </p>
          <ul>
            <li><strong>Service Providers:</strong> Trusted partners who manage checkouts, package logistics, or send customer notifications.</li>
            <li><strong>Legal Requirements:</strong> Regulatory bodies when legally required to comply with court orders or prevent fraud.</li>
          </ul>

          <h2>4. Data Security</h2>
          <p>
            We implement industry-standard security measures, including SSL encryption and secure payment gateways, to safeguard your transaction inputs. However, please note that no electronic transmission or storage method is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2>5. Your Rights and Choices</h2>
          <p>
            You have the right to access, edit, update, or request the deletion of your personal or assessment data. To exercise these rights, please contact our support desk at <strong>ajaherbal1@gmail.com</strong>.
          </p>

          <h2>6. Contact Us</h2>
          <p>
            If you have any queries about our privacy practices, please contact us at:
            <br />
            <strong>AJA HERBAL (AJAVEDA)</strong>
            <br />
            Email: ajaherbal1@gmail.com
            <br />
            Address: Faridabad, Haryana, 121004
          </p>
        </div>
      </div>
    </main>
  );
}
