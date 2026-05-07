"use client";

import React, { useState } from 'react';
import styles from './WellnessExperience.module.css';

const questions = [
  {
    id: 1,
    title: 'What is your primary health concern?',
    options: [
      { id: 'diabetes', label: 'Blood Sugar / Diabetes' },
      { id: 'metabolism', label: 'Metabolic Balance' },
      { id: 'digestion', label: 'Digestive Health' },
      { id: 'joints', label: 'Joint & Muscle Support' }
    ]
  },
  {
    id: 2,
    title: 'What is your age group?',
    options: [
      { id: '18-35', label: '18 - 35 Years' },
      { id: '36-50', label: '36 - 50 Years' },
      { id: '51-65', label: '51 - 65 Years' },
      { id: '65+', label: '65+ Years' }
    ]
  },
  {
    id: 3,
    title: 'Select your blood group',
    options: [
      { id: 'a', label: 'Type A' },
      { id: 'b', label: 'Type B' },
      { id: 'ab', label: 'Type AB' },
      { id: 'o', label: 'Type O' },
      { id: 'dont_know', label: 'I don\'t know' }
    ]
  },
  {
    id: 4,
    title: 'What is your current lifestyle goal?',
    options: [
      { id: 'energy', label: 'Boost Daily Energy' },
      { id: 'weight', label: 'Manage Weight' },
      { id: 'sleep', label: 'Improve Sleep & Stress' },
      { id: 'immunity', label: 'Strengthen Immunity' }
    ]
  }
];

export const WellnessExperience = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const totalSteps = questions.length;

  const handleSelect = (questionId: number, optionId: string) => {
    setAnswers({ ...answers, [questionId]: optionId });
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getProgressWidth = () => {
    if (isCompleted) return '100%';
    return `${(currentStep / (totalSteps - 1)) * 100}%`;
  };

  const renderResult = () => (
    <div className={styles.resultScreen}>
      <h2 className={styles.questionTitle} style={{ marginBottom: '1rem' }}>Your Personalized Protocol</h2>
      <p style={{ color: 'var(--color-text-light)', marginBottom: '3rem' }}>
        Based on your unique Ayurvedic body type and metabolic needs.
      </p>
      
      <div className={styles.scoreCircle}>
        <span className={styles.scoreValue}>82</span>
        <span className={styles.scoreLabel}>Wellness Score</span>
      </div>

      <div className={styles.recommendationCard}>
        <div className={styles.recommendationImage} style={{ padding: 0, overflow: 'hidden' }}>
          <img src="/product_bottle.png" alt="Metabolic Reset System" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div className={styles.recommendationContent}>
          <span style={{ color: 'var(--color-accent)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recommended For You</span>
          <h4>Metabolic Reset System</h4>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            A comprehensive 90-day protocol tailored to support insulin sensitivity and stable energy levels throughout the day.
          </p>
          <button style={{ 
            backgroundColor: 'var(--color-primary)', 
            color: 'white', 
            border: 'none', 
            padding: '1rem 2rem', 
            borderRadius: '4px',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            cursor: 'pointer'
          }}>
            Start Your Wellness Journey
          </button>
        </div>
      </div>
      
      <button 
        onClick={() => { setIsCompleted(false); setCurrentStep(0); setAnswers({}); }}
        style={{ marginTop: '2rem', background: 'none', border: 'none', color: 'var(--color-text-light)', textDecoration: 'underline', cursor: 'pointer' }}
      >
        Retake Assessment
      </button>
    </div>
  );

  return (
    <section className={styles.section} id="assessment">
      <div className={styles.header}>
        <h2 className="text-h2">Find Your Ayurvedic Protocol</h2>
      </div>

      <div className={styles.container}>
        {!isCompleted && (
          <div className={styles.progressContainer}>
            <div className={styles.progressBar} style={{ width: getProgressWidth() }} />
            {questions.map((q, idx) => (
              <div 
                key={q.id} 
                className={`${styles.progressStep} ${idx === currentStep ? styles.active : ''} ${idx < currentStep ? styles.completed : ''}`}
              >
                {idx < currentStep ? (
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  idx + 1
                )}
              </div>
            ))}
          </div>
        )}

        {isCompleted ? renderResult() : (
          <div key={currentStep} className={styles.stepContent}>
            <h3 className={styles.questionTitle}>{questions[currentStep].title}</h3>
            
            <div className={styles.optionsGrid}>
              {questions[currentStep].options.map((option) => (
                <button
                  key={option.id}
                  className={`${styles.optionCard} ${answers[questions[currentStep].id] === option.id ? styles.selected : ''}`}
                  onClick={() => handleSelect(questions[currentStep].id, option.id)}
                >
                  <span className={styles.optionTitle}>{option.label}</span>
                </button>
              ))}
            </div>

            <div className={styles.navigation}>
              {currentStep > 0 ? (
                <button className={`${styles.navButton} ${styles.prevButton}`} onClick={handlePrev}>
                  Back
                </button>
              ) : <div></div>}
              
              <button 
                className={`${styles.navButton} ${styles.nextButton}`} 
                onClick={handleNext}
                disabled={!answers[questions[currentStep].id]}
              >
                {currentStep === totalSteps - 1 ? 'Show Results' : 'Next Step'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
