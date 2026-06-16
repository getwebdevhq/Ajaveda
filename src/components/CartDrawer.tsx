'use client';

import React, { useState } from 'react';
import { useStore, CartItem } from '@/store/useStore';
import styles from './CartDrawer.module.css';
import { X, ShoppingBag, Trash2, Plus, Minus, ShieldCheck, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const CROSS_SELL_CANDIDATES = [
  {
    id: 'p2',
    title: 'AJAVEDA Wellness Kit',
    positioning: 'Starter Wellness',
    price: 300,
    image: '/wellness_kit.jpg'
  },
  {
    id: 'p3',
    title: 'Herbal Fasting Powder',
    positioning: 'Fasting Support',
    price: 2499,
    image: '/fasting_b_plus.jpg'
  },
  {
    id: 'p4',
    title: 'Herbal Constipation Medicine',
    positioning: 'Digestive Wellness',
    price: 1499,
    image: '/constipation_supplement.jpg'
  }
];

export function CartDrawer() {
  const { 
    isCartOpen, 
    setCartOpen, 
    cart, 
    updateQuantity, 
    removeFromCart, 
    addToCart,
    getSubtotal, 
    getDiscount, 
    getTotal 
  } = useStore();

  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const total = getTotal();

  const handleClose = () => setCartOpen(false);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate premium headless Shopify checkout hand-off
    setTimeout(() => {
      setIsCheckingOut(false);
      alert("Redirecting to Shopify Secure Headless Checkout... (Simulation of Headless Cart Hand-off)");
      // Redirect to a external shopify link or simple success
      window.open('https://checkout.shopify.com/mock', '_blank');
    }, 2000);
  };

  // Find a cross sell product not already in the cart
  const recommendedCrossSell = CROSS_SELL_CANDIDATES.find(
    candidate => !cart.some(item => item.id === candidate.id)
  );

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`${styles.backdrop} ${isCartOpen ? styles.backdropVisible : ''}`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div className={`${styles.drawer} ${isCartOpen ? styles.drawerOpen : ''}`}>
        
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>
            <ShoppingBag size={20} strokeWidth={1.5} className="text-accent" />
            <span>Wellness Stack</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </span>
          </h2>
          <button onClick={handleClose} className={styles.closeBtn} aria-label="Close cart">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {cart.length === 0 ? (
            <div className={styles.emptyState}>
              <ShoppingBag size={48} strokeWidth={1} style={{ opacity: 0.3, color: 'var(--color-accent-green)' }} />
              <h3 className={styles.emptyTitle}>Your Stack is Empty</h3>
              <p className={styles.emptyText}>
                Complete the personalized assessment to discover your recommended Ayurvedic support protocol.
              </p>
              <a href="#assessment" onClick={handleClose}>
                <button className={styles.shopBtn}>Start Assessment</button>
              </a>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className={styles.itemList}>
                {cart.map((item) => {
                  const uniqueKey = `${item.id}-${item.selectedBloodGroup || ''}-${item.selectedCareTier || ''}`;
                  return (
                    <div key={uniqueKey} className={styles.itemCard}>
                      <div className={styles.itemImageWrapper}>
                        <Image 
                          src={item.image || '/product_bottle.png'} 
                          alt={item.title} 
                          width={64} 
                          height={64}
                          className={styles.itemImage}
                        />
                      </div>
                      
                      <div className={styles.itemInfo}>
                        <div>
                          <span className={styles.itemCategory}>{item.positioning}</span>
                          <h4 className={styles.itemTitle}>{item.title}</h4>
                          {(item.selectedBloodGroup || item.selectedCareTier) && (
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px', fontSize: '0.78rem' }}>
                              {item.selectedBloodGroup && (
                                <span style={{ backgroundColor: 'rgba(74, 93, 51, 0.08)', color: 'var(--color-accent-green)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                                  Blood: {item.selectedBloodGroup}
                                </span>
                              )}
                              {item.selectedCareTier && (
                                <span style={{ backgroundColor: 'rgba(166, 140, 72, 0.08)', color: 'var(--color-gold-accent)', padding: '2px 8px', borderRadius: '4px', fontWeight: 500 }}>
                                  Tier: {item.selectedCareTier}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        <div className={styles.itemActions}>
                          <div className={styles.quantityControls}>
                            <button 
                              onClick={() => updateQuantity(uniqueKey, item.quantity - 1)}
                              className={styles.qtyBtn}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={12} />
                            </button>
                            <span className={styles.qtyVal}>{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(uniqueKey, item.quantity + 1)}
                              className={styles.qtyBtn}
                              aria-label="Increase quantity"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span className={styles.itemPrice}>₹{item.price * item.quantity}</span>
                            <button 
                              onClick={() => removeFromCart(uniqueKey)}
                              className={styles.removeBtn}
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Cross-Sell */}
              {recommendedCrossSell && (
                <div className={styles.crossSellSection}>
                  <h3 className={styles.crossSellTitle}>Enhance Your Protocol</h3>
                  <div className={styles.crossSellCard}>
                    <div className={styles.itemImageWrapper} style={{ width: '48px', height: '48px' }}>
                      <Image 
                        src={recommendedCrossSell.image || '/product_bottle.png'} 
                        alt={recommendedCrossSell.title} 
                        width={40} 
                        height={40}
                        className={styles.itemImage}
                      />
                    </div>
                    <div className={styles.crossSellInfo}>
                      <div className={styles.crossSellName}>{recommendedCrossSell.title}</div>
                      <div className={styles.crossSellPrice}>₹{recommendedCrossSell.price}</div>
                    </div>
                    <button 
                      onClick={() => addToCart({
                        id: recommendedCrossSell.id,
                        title: recommendedCrossSell.title,
                        price: recommendedCrossSell.price,
                        positioning: recommendedCrossSell.positioning,
                        image: recommendedCrossSell.image
                      })}
                      className={styles.addCrossSellBtn}
                    >
                      Add
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Subtotal</span>
              <span className={styles.summaryVal}>₹{subtotal}</span>
            </div>
            
            {discount.amount > 0 && (
              <div className={styles.discountRow}>
                <span>{discount.name}</span>
                <span>-₹{discount.amount}</span>
              </div>
            )}

            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Shipping</span>
              <span className={styles.summaryVal} style={{ color: 'var(--color-accent-green)' }}>Complimentary</span>
            </div>

            <div className={styles.totalRow}>
              <span>Grand Total</span>
              <span className={styles.totalVal}>₹{total}</span>
            </div>

            <button 
              onClick={handleCheckout} 
              disabled={isCheckingOut} 
              className={styles.checkoutBtn}
            >
              {isCheckingOut ? (
                <>
                  <div className={styles.spinner} />
                  <span>Securing Hand-off...</span>
                </>
              ) : (
                <>
                  <span>Checkout Protocol</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            <div className={styles.shippingInfo}>
              <ShieldCheck size={14} className="text-accent" />
              <span>Shopify headless checkout with 256-bit encryption</span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
