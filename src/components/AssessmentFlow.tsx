'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { getPersonalizedRecommendation } from '@/app/actions/recommend';
import styles from './AssessmentFlow.module.css';
import { Check, ArrowRight, Sparkles, ChevronRight, Activity } from 'lucide-react';

const steps = [
  {
    step: 1,
    question: "Select your primary wellness goal",
    key: 'concern',
    subtitle: "Every AJAVEDA formulation is customized to target distinct biological systems.",
    options: [
      "Blood Sugar Balance",
      "Digestive Health",
      "Joint Support",
      "Energy & Metabolism",
      "General Wellness"
    ]
  },
  {
    step: 2,
    question: "Choose your blood group",
    key: 'bloodGroup',
    subtitle: "We correlate fluid biomarkers with Ayurvedic botanical intelligence.",
    options: [
      "O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"
    ]
  },
  {
    step: 3,
    question: "What best describes your daily lifestyle?",
    key: 'lifestyle',
    subtitle: "Lifestyle telemetry helps us align formulation concentration with daily movement.",
    options: [
      "Sedentary (Minimal movement)",
      "Moderately Active (Daily walks / light training)",
      "Highly Active (Physical labor / athletic routine)"
    ]
  },
  {
    step: 4,
    question: "Identify your prominent wellness challenges",
    key: 'goals',
    subtitle: "Select all symptoms or challenges that you actively wish to support.",
    options: [
      "Frequent glucose spikes or fatigue",
      "Bloating, irregular elimination, or Ama build-up",
      "Joint friction, structural stiffness, or discomfort",
      "Low energy, sluggish metabolism, or sleep cycles"
    ]
  }
];

const LOADER_MESSAGES = [
  "Calibrating Ayurvedic metabolic baseline (Agni)...",
  "Correlating blood group markers with botanical intelligence...",
  "Analyzing physical lifestyle telemetry and Vata/Pitta/Kapha ratios...",
  "Compiling synergistic AJAVEDA formulation blueprint..."
];

export function AssessmentFlow() {
  const router = useRouter();
  const { setAnswers, setRecommendation } = useStore();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [answersState, setAnswersState] = useState<Record<string, any>>({
    concern: [],
    bloodGroup: '',
    lifestyle: '',
    goals: []
  });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeMessageIndex, setActiveMessageIndex] = useState(0);

  // Animate the loader statuses sequentially
  useEffect(() => {
    if (!isAnalyzing) return;
    const interval = setInterval(() => {
      setActiveMessageIndex(prev => {
        if (prev < LOADER_MESSAGES.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 850);
    return () => clearInterval(interval);
  }, [isAnalyzing]);

  const handleOptionSelect = (option: string, key: string) => {
    if (key === 'goals' || key === 'concern') {
      setAnswersState(prev => {
        const currentList = [...(prev[key] || [])];
        const idx = currentList.indexOf(option);
        if (idx > -1) {
          currentList.splice(idx, 1);
        } else {
          currentList.push(option);
        }
        return { ...prev, [key]: currentList };
      });
    } else {
      setAnswersState(prev => ({ ...prev, [key]: option }));
    }
  };

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Begin Cinematic Analysis Flow
      setIsAnalyzing(true);
      
      const concern = answersState.concern;
      const bloodGroup = answersState.bloodGroup;
      const lifestyle = answersState.lifestyle;
      const goals = answersState.goals;

      // Save to Zustand
      setAnswers({ concern, bloodGroup, lifestyle, goals });

      // Run Server Action & delay concurrently for cinematic impact
      const actionPromise = getPersonalizedRecommendation(concern.join(', '), bloodGroup, lifestyle, goals);
      const timerPromise = new Promise(resolve => setTimeout(resolve, 3600));

      try {
        const [recResult] = await Promise.all([actionPromise, timerPromise]);
        
        // Save recommendation to Zustand
        setRecommendation(recResult);
        
        // Push router to recommendation dashboard
        router.push('/recommendation');
      } catch (err) {
        console.error("Analysis compilation error:", err);
        setIsAnalyzing(false);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const currentQuestion = steps[currentStep];
  const isBloodGroupStep = currentQuestion.key === 'bloodGroup';
  const isGoalsStep = currentQuestion.key === 'goals';

  // Check if option is selected
  const isSelected = (option: string) => {
    if (currentQuestion.key === 'goals' || currentQuestion.key === 'concern') {
      return (answersState[currentQuestion.key] || []).includes(option);
    }
    return answersState[currentQuestion.key] === option;
  };

  const isNextDisabled = () => {
    if (currentQuestion.key === 'goals' || currentQuestion.key === 'concern') {
      return (answersState[currentQuestion.key] || []).length === 0;
    }
    return !answersState[currentQuestion.key];
  };

  if (isAnalyzing) {
    return (
      <section className={styles.assessmentSection} id="assessment" style={{ minHeight: '85vh' }}>
        <div className="container flex-center">
          <div className={styles.loaderContainer}>
            <div className={styles.loaderCircle}></div>
            
            <div style={{ textAlign: 'center', zIndex: 5 }}>
              <div className={styles.loaderBadge}>
                <Activity size={12} className={styles.pulseIcon} />
                <span>Molecular Bio-Telemetry</span>
              </div>
              <h3 className={styles.loaderTitle}>
                Synthesizing Biomarkers
              </h3>
              <p className={styles.loaderSubtitle}>
                Calibrating blood group antigens with standardized pharmacopoeia
              </p>
            </div>

            <div className={styles.loaderStatusList}>
              {LOADER_MESSAGES.map((msg, idx) => {
                let statusClass = styles.statusItem;
                if (idx === activeMessageIndex) {
                  statusClass = `${styles.statusItem} ${styles.statusActive}`;
                } else if (idx < activeMessageIndex) {
                  statusClass = `${styles.statusItem} ${styles.statusCompleted}`;
                }
                return (
                  <div key={idx} className={statusClass}>
                    {idx < activeMessageIndex ? (
                      <Check size={14} className={styles.completedCheck} />
                    ) : (
                      <span className={styles.pendingBullet}>●</span>
                    )}
                    <span>{msg}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.assessmentSection} id="assessment">
      <div className="container flex-center">
        <div className={styles.assessmentContainer}>
          
          {/* Progress Header */}
          <div className={styles.progressContainer}>
            <div className={styles.progressBar}></div>
            <div 
              className={styles.progressFill} 
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            ></div>
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`${styles.progressStep} ${index === currentStep ? styles.active : ''} ${index < currentStep ? styles.completed : ''}`}
              >
                {index < currentStep ? '✓' : step.step}
              </div>
            ))}
          </div>

          <div className={styles.headerBlock}>
            <div className={styles.stepIndicator}>
              <Sparkles size={12} className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
              <span>Step {currentQuestion.step} of 4</span>
            </div>
            <h2 className={styles.questionTitle}>{currentQuestion.question}</h2>
            <p className={styles.questionSubtitle}>{currentQuestion.subtitle}</p>
          </div>

          {(isGoalsStep || currentQuestion.key === 'concern') && (
            <p className={styles.multiSelectNotice}>
              Select all options that apply to customize your stack formula
            </p>
          )}

          <div className={`${styles.optionsGrid} ${isBloodGroupStep ? styles.bloodGroupGrid : ''}`}>
            {currentQuestion.options.map((option) => (
              <button
                key={option}
                className={`${styles.optionButton} ${isSelected(option) ? styles.selected : ''}`}
                onClick={() => handleOptionSelect(option, currentQuestion.key)}
              >
                {isBloodGroupStep ? (
                  <span className={styles.bloodText}>{option}</span>
                ) : (
                  <div className={styles.optionContent}>
                    {isSelected(option) && <Check size={16} className={styles.checkIndicator} />}
                    <span>{option}</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className={styles.navigationButtons}>
            <button 
              className={styles.btnSecondary} 
              onClick={handleBack}
              style={{ visibility: currentStep === 0 ? 'hidden' : 'visible' }}
            >
              Back
            </button>
            <button 
              className={styles.btnPrimary} 
              onClick={handleNext}
              disabled={isNextDisabled()}
            >
              <span>{currentStep === steps.length - 1 ? 'Formulate Stacks' : 'Continue'}</span>
              <ChevronRight size={16} />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
