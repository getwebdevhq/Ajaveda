import React from 'react';
import type { Metadata } from 'next';
import styles from '../policy.module.css';

export const metadata: Metadata = {
  title: 'Shipping Policy | AJAVEDA',
  description: 'Learn about AJAVEDA\'s delivery timelines, order processing times, and shipment tracking across India.',
};

export default function ShippingPolicyPage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Shipping Policy</h1>
        <span className={styles.lastUpdated}>Last updated: June 15, 2026</span>
        
        <div className={styles.content}>
          <p>
            At AJAVEDA, we strive to ensure a smooth, quick, and reliable shipping experience. This Shipping Policy details our processing timelines, delivery commitments, and terms for all orders placed through ajaveda.com.
          </p>

          <h2>1. Order Processing Time</h2>
          <ul>
            <li>
              <strong>1.1 Order Confirmation:</strong> Upon placing your order, you will receive an automatic email and/or SMS confirmation containing your order summary.
            </li>
            <li>
              <strong>1.2 Processing window:</strong> All ready-to-dispatch formulations are prepared and packaged within <strong>4 to 5 business days</strong> of order confirmation. Custom blood-group protocols are extracted and bottled fresh under stringent Ayurvedic standards before dispatch.
            </li>
          </ul>

          <h2>2. Domestic Delivery Timelines</h2>
          <p>
            We offer complimentary shipping for all prepaid and COD (Cash on Delivery) orders across India. Once dispatched, domestic orders typically reach their destination within <strong>5 to 7 business days</strong>.
          </p>
          <p>
            * Please note: Remote locations, regional holidays, or adverse weather conditions may occasionally cause minor transit delays.
          </p>

          <h2>3. Shipment Tracking</h2>
          <p>
            As soon as your package is dispatched, we will send you an email/SMS containing a unique tracking number and a link to trace the parcel via our delivery partners. Please allow up to 24 hours for the carrier's system to update the initial tracking scans.
          </p>

          <h2>4. Shipping Address & Delivery Issues</h2>
          <ul>
            <li>
              <strong>4.1 Address Accuracy:</strong> To prevent delivery delays, please ensure your shipping address, pincode, and mobile number are 100% correct. We cannot be held liable for misdelivery due to incorrect or incomplete information.
            </li>
            <li>
              <strong>4.2 Delivery Attempts:</strong> Our shipping partners will make multiple attempts to deliver the package. If all attempts fail or the package is refused without notice, the parcel will be returned to us. Reshipment fees may apply in such instances.
            </li>
            <li>
              <strong>4.3 Undeliverable Packages:</strong> If a shipment returns to us as undeliverable, our support desk will contact you to confirm a corrected address.
            </li>
          </ul>

          <h2>5. Damaged or Lost Parcels</h2>
          <ul>
            <li>
              <strong>5.1 Damaged on Arrival:</strong> If you receive a box that appears tampered with or leaking, please take a photo/video immediately and write to us at <strong>ajaherbal1@gmail.com</strong> or call <strong>+91-78383 11988</strong> within 24 hours of delivery. We will arrange a replacement.
            </li>
            <li>
              <strong>5.2 Lost in Transit:</strong> If your order does not arrive within the estimated timeframe and tracking shows no updates, notify us, and we will initiate an investigation with the carrier to locate or replace your stack.
            </li>
          </ul>

          <h2>6. Contact Us</h2>
          <p>
            If you have any questions regarding your shipment status, reach our dispatch team at:
            <br />
            <strong>AJA HERBAL Dispatch Desk</strong>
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
