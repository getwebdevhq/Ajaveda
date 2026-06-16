import React from 'react';
import type { Metadata } from 'next';
import styles from '../policy.module.css';

export const metadata: Metadata = {
  title: 'Returns & Exchange | AJAVEDA',
  description: 'Learn about AJAVEDA\'s 15-day return and exchange policy for incorrect or damaged shipments.',
};

export default function ReturnsExchangePage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Returns & Exchange</h1>
        <span className={styles.lastUpdated}>Last updated: June 15, 2026</span>
        
        <div className={styles.content}>
          <p>
            At AJAVEDA, we strive to ensure that you receive the exact, high-quality formulations you ordered. However, we understand that order variations can occasionally occur. If you receive an incorrect product, please review our Return and Exchange guidelines below.
          </p>

          <h2>1. 15-Day Return Window</h2>
          <p>
            Returns and exchanges are accepted within <strong>15 days</strong> of receiving your parcel. To report an issue, please contact our customer care team immediately via email at <strong>ajaherbal1@gmail.com</strong> or call us at <strong>+91-78383 11988</strong>.
          </p>

          <h2>2. Filing a Request</h2>
          <p>When reporting an incorrect or damaged shipment, please provide the following details:</p>
          <ul>
            <li>Your Order Number (e.g., #AJV-1029)</li>
            <li>A brief description of the incorrect item you received</li>
            <li>Clear photographs of the incorrect product and the outer shipping label, showing the discrepancy</li>
          </ul>

          <h2>3. Eligibility Criteria</h2>
          <ul>
            <li>Returns or exchanges are only applicable to items that were incorrectly shipped, received damaged, or contain manufacturing defects.</li>
            <li>The product must remain **unused, unopened, and in its original packaging** with seals intact. Due to the sanitary nature of consumable Ayurvedic liquids and oils, we cannot accept returns for opened bottles.</li>
          </ul>

          <h2>4. Return Shipment & Costs</h2>
          <p>
            Once our customer service team reviews and approves your request, we will issue a return authorization. We will organize a reverse pick-up from your address. In cases of incorrect or damaged shipment, **AJAVEDA will bear the full cost of return shipping**. Do not return any products without obtaining a return authorization first.
          </p>

          <h2>5. Inspections & Resolution</h2>
          <ul>
            <li>
              <strong>5.1 Product Inspection:</strong> Upon receiving the returned item at our Faridabad facility, our quality control team will inspect it. If confirmed to be incorrect or damaged, we will immediately initiate the exchange or refund.
            </li>
            <li>
              <strong>5.2 Replacement:</strong> If you choose a replacement, we will ship the correct item to you at no extra charge.
            </li>
            <li>
              <strong>5.3 Refunds:</strong> If you select a refund, the amount will be credited back to your original payment method (prepaid) or bank account (COD) within <strong>15 business days</strong> of product arrival. Refund credits typically reflect in your account within 4 to 5 working days after processing.
            </li>
          </ul>

          <h2>6. Contact Us</h2>
          <p>
            If you have any queries about returns, please reach out to:
            <br />
            <strong>AJA HERBAL Customer Support</strong>
            <br />
            Phone: +91-78383 11988
            <br />
            Email: ajaherbal1@gmail.com
          </p>
        </div>
      </div>
    </main>
  );
}
