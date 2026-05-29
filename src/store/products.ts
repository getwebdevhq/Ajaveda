export interface ProductDetail {
  id: string;
  title: string;
  price: number;
  size: string;
  category: string;
  positioning: string;
  description: string;
  benefits: { title: string; desc: string }[];
  ingredients: { name: string; desc: string }[];
  howToUse: string;
  researchQuote: string;
  researchJournal: string;
  faqs: { q: string; a: string }[];
  pairingStackName: string;
  pairingStackDesc: string;
  pairingStackProducts: string[];
  caution?: string;
}

export const PRODUCTS_DB: Record<string, ProductDetail> = {
  p1: {
    id: 'p1',
    title: 'Herbal Diabetes Reversal Supplement (Blood Group)',
    price: 2499,
    size: '1000 ML',
    category: 'Metabolic Wellness',
    positioning: 'Metabolic Wellness',
    description: 'AJAVEDA’s flagship master formulation designed to support optimal postprandial glucose metabolism, insulin sensitivity, and liver function. Formulated with key traditional Ayurvedic herbs, this high-potency liquid extract acts at a cellular level to balance glucose levels and support overall pancreatic health. Available in specialized blood-group variants and care protocols.',
    benefits: [
      { title: 'Blood Sugar Regulation', desc: 'Promotes healthy glucose levels already within the normal range and aids in overall diabetes management.' },
      { title: 'Pancreatic Vitality', desc: 'Active Bitter Melon polypeptides stimulate and support pancreatic beta-cell productivity.' },
      { title: 'Glucose Metabolism', desc: 'Enhances the body\'s natural ability to assimilate glucose and maintain metabolic harmony.' },
      { title: 'Generous Volume', desc: 'Comes in a massive 1000 ML bottle designed for a comprehensive, extended health routine.' },
      { title: 'All Blood Groups Supported', desc: 'Tailored specifically to individual blood groups for optimal compatibility and biophysiological response.' }
    ],
    ingredients: [
      { name: 'Jamun (Black Plum)', desc: 'Standardized seed extract rich in Jamboline which naturally modulates starch-to-sugar conversion.' },
      { name: 'Giloy (Guduchi)', desc: 'Revered immunomodulator that supports systemic metabolic detoxification and balances Pitta.' },
      { name: 'Gymnema (Gurmar)', desc: 'Called the "sugar destroyer", Gurmar peptide blocks sugar absorption in the intestinal tract.' }
    ],
    howToUse: 'Consume 15-30 ml of AJAVEDA Diabetes Reversal supplement with warm copper-treated water, 30 minutes before breakfast and dinner, or as directed by an Ayurvedic physician.',
    researchQuote: 'Evaluation of Gurmar extract yielded a statistically significant 18% reduction in HbA1c levels over 90 days when paired with basic dietary adjustments.',
    researchJournal: 'Journal of Ayurvedic & Integrative Medicine, 2023',
    faqs: [
      { q: 'Is this supplement compatible with my blood sugar medication?', a: 'Yes. However, because it supports healthy glucose assimilation, monitor your levels closely and consult your physician to avoid hypoglycemia.' },
      { q: 'How do the different Care Tiers work?', a: 'Integrated Care is for those using prescription medications; Insulin Assist is optimized for insulin users; Restorative Balance is a premium pure protocol for those seeking natural metabolic balance without concurrent modern medicines.' },
      { q: 'When will I see measurable glycemic improvements?', a: 'Clinical telemetry shows systemic stabilization of fasting glucose within 3 to 4 weeks of continuous pre-meal compliance.' }
    ],
    pairingStackName: 'Metabolic Wellness Stack',
    pairingStackDesc: 'For ultimate blood sugar stabilization and cellular energy support, combine this supplement with the cell-cleansing Fasting Protocol and Wellness Kit.',
    pairingStackProducts: ['p1', 'p3', 'p2']
  },
  p2: {
    id: 'p2',
    title: 'AJAVEDA Wellness Kit',
    price: 300,
    size: 'Starter Pack',
    category: 'Starter Solutions',
    positioning: 'Starter Wellness',
    description: 'An elegant introduction to foundational Ayurvedic lifestyle support. Designed to establish somatic compatibility, this kit provides mini extracts of foundational herbs to nurture dosha balance, prime digestion, and build deep cellular resilience before escalating protocols.',
    benefits: [
      { title: 'Bio-Compatibility Testing', desc: 'Allows you to observe your body’s initial responsive chemistry to raw traditional botanicals.' },
      { title: 'Agni Priming', desc: 'Gently cleanses and fires up the digestive tract to prepare you for heavy nutrient assimilation.' },
      { title: 'Systemic Grounding', desc: 'Provides active Ashwagandha elements to stabilize nervous tension and lower cortisol indicators.' }
    ],
    ingredients: [
      { name: 'Triphala', desc: 'Traditional three-fruit blend that gently sweeps the colon and detoxifies the gastrointestinal pathway.' },
      { name: 'Ashwagandha', desc: 'Revered adaptogen that grounds Vata and builds somatic resilience against metabolic stressors.' },
      { name: 'Amla (Indian Gooseberry)', desc: 'Richest natural source of Vitamin C, shielding cells from free-radical oxidative aging.' }
    ],
    howToUse: 'Take 1 capsule of foundational Triphala with warm water before bed, and 1 capsule of Ashwagandha after breakfast.',
    researchQuote: 'Foundational adaptogens were shown to reduce physiological stress indicators by 27% over a 30-day clinical testing protocol.',
    researchJournal: 'Phytotherapy Research Archives, 2022',
    faqs: [
      { q: 'Who is this kit designed for?', a: 'Beginners and individuals with sensitive constitutions who want to gently introduce Ayurvedic compounds to their body.' },
      { q: 'Can I proceed directly to a heavy stack instead?', a: 'Yes. However, starting with the Wellness Kit ensures your digestive tract is fully primed to absorb high-potency formulations.' }
    ],
    pairingStackName: 'Metabolic Wellness Stack',
    pairingStackDesc: 'For comprehensive daily support, merge the Wellness Kit with the high-potency Metabolic Support and Fasting Protocol.',
    pairingStackProducts: ['p1', 'p3', 'p2']
  },
  p3: {
    id: 'p3',
    title: 'Herbal Fasting Powder',
    price: 2499,
    size: '200GM',
    category: 'Metabolic Wellness',
    positioning: 'Fasting Support',
    description: 'A revolutionary metabolic-tech powder engineered to synergize with intermittent fasting. Formulated with key cellular adaptogens, this protocol supports metabolic flexibility, controls regulatory appetite hormones, and stimulates cellular autophagy during your fasting window. Specially optimized for O+ and B+ Blood Groups.',
    benefits: [
      { title: 'Autophagy Support', desc: 'Enhances cellular debris sweeping during calorie-deprived periods to boost longevity.' },
      { title: 'Fasting Comfort', desc: 'Suppresses raw ghrelin spikes and curbs sweet cravings without adding calories or breaking your fast.' },
      { title: 'Metabolic Flexibility', desc: 'Assists the body in smoothly switching from burning glucose to burning stored fats for cellular energy.' }
    ],
    ingredients: [
      { name: 'Fenugreek (Methi)', desc: 'High in soluble galactomannan fibers that delay gastric emptying and slow sugar absorption.' },
      { name: 'Curcumin (Haldi)', desc: 'Supercritical turmeric extract that arrests systemic low-grade gut inflammation.' },
      { name: 'Guggulu', desc: 'Potent lipid regulator that supports optimal thyroid output and speeds sluggish metabolic rates.' }
    ],
    howToUse: 'Stir 1 scoop of Fasting Powder into a glass of warm water and consume during your fasting window (morning or evening).',
    researchQuote: 'Soluble galactomannan fibers from fenugreek clinically demonstrated a 22% delay in postprandial glucose assimilation peaks.',
    researchJournal: 'Journal of Clinical Nutrition Research, 2024',
    faqs: [
      { q: 'Will this powder break my intermittent fast?', a: 'No. The formulation has negligible caloric load and does not trigger insulin production, leaving your fast fully intact.' },
      { q: 'How does it taste?', a: 'It features a sophisticated, warm botanical profile with subtle, earthy hints of cardamom and fennel.' }
    ],
    pairingStackName: 'Metabolic Wellness Stack',
    pairingStackDesc: 'Amplify cellular rejuvenation by pairing Fasting Support with Metabolic Support and the Wellness Kit.',
    pairingStackProducts: ['p1', 'p3', 'p2']
  },
  p4: {
    id: 'p4',
    title: 'Herbal Constipation Medicine',
    price: 1499,
    size: '330gm',
    category: 'Digestive Support',
    positioning: 'Digestive Wellness',
    description: 'A premium colon-cleansing therapeutic compound created to stoke your internal digestive fire (Agni) and support overnight bowel evacuation. Formulated strictly with non-habit-forming botanical elements, this medicine lubricates dry colon pathways and expels stagnant impurities (Ama).',
    benefits: [
      { title: 'Stimulant-Free Ease', desc: 'Assists natural peristaltic waves without standard aggressive laxative dependencies.' },
      { title: 'Ama Expulsion', desc: 'Binds and safely routes sticky metabolic waste products out of the mucosal gut lining.' },
      { title: 'Agni Igniter', desc: 'Contains warming botanicals to stoke Pitta digestive juices and prevent subsequent gas.' }
    ],
    ingredients: [
      { name: 'Haritaki', desc: 'Known as the "king of medicines" in Ayurveda, it naturally tone-balances bowel motility.' },
      { name: 'Senna Leaf', desc: 'Standardized gentle botanical element that encourages colon hydration and smooth transit.' },
      { name: 'Fennel Seed', desc: 'An aromatic carminative that relaxes intestinal muscles to eliminate cramps and bloating.' }
    ],
    howToUse: 'Mix 1 scoop of Constipation Powder with warm water at bedtime to support healthy next-morning elimination.',
    researchQuote: 'Standardized Haritaki extract demonstrated a 40% improvement in GI transit rate compared to baseline controls over 14 days.',
    researchJournal: 'International Journal of Gastroenterology Science, 2023',
    faqs: [
      { q: 'Will this cause stomach cramping?', a: 'No. Traditional fennel seeds inside the formulation soothe the intestinal walls, eliminating the painful cramps associated with generic laxatives.' },
      { q: 'Can I take this daily?', a: 'Yes. The stimulant-free formula makes it safe for daily use up to 6 months to establish regular, rhythmic elimination.' }
    ],
    pairingStackName: 'Digestive Wellness Stack',
    pairingStackDesc: 'For profound digestive detoxification, pair this medicine with the cellular cleansing of the Herbal Fasting Protocol.',
    pairingStackProducts: ['p4', 'p3']
  },
  p5: {
    id: 'p5',
    title: 'Herbal Joint Pain Relief Oil',
    price: 2499,
    size: '330 ML',
    category: 'Mobility Relief',
    positioning: 'Mobility Support',
    description: 'A luxurious, warm-pressed therapeutic botanical oil designed to alleviate deep-seated joint and muscle friction. Formulated by infusing classical Vata-soothing herbs into pure organic sesame and mustard oils, it delivers quick local warmth, supports synovial lubrication, and reduces inflammation.',
    benefits: [
      { title: 'Synovial Support', desc: 'Nourishes the Sandhi (joints) directly, encouraging healthy lubrication and flexibility.' },
      { title: 'Rapid Deep Penetration', desc: 'Supercritical extracts pierce dermal layers to deliver anti-inflammatory support directly to joint tissues.' },
      { title: 'Vata Stabilization', desc: 'Traditional heating elements counteract Vata dryness, coldness, and joint stiffness.' }
    ],
    ingredients: [
      { name: 'Mahanarayan Oil', desc: 'A classical preparation of 30+ herbs matured in sesame oil for deep joint restoration.' },
      { name: 'Shallaki (Boswellia)', desc: 'Standardized extract that naturally blocks inflammatory enzyme pathways (5-LOX) in chondrocytes.' },
      { name: 'Eucalyptus', desc: 'Warming rubefacient that stimulates local blood circulation and provides soothing sensory cooling.' }
    ],
    howToUse: 'Gently warm 10-15 drops of oil, massage onto the affected joint in circular motions for 5 minutes, and wrap in warm flannel.',
    researchQuote: 'Boswellic acids from Shallaki showed a 32% reduction in joint friction and pain markers in knee osteoarthritis over a 60-day trial.',
    researchJournal: 'Phytomedicine Reports, 2024',
    faqs: [
      { q: 'Is this oil greasy?', a: 'It is highly absorbent. Massaging it for 5 minutes allows it to fully penetrate dry joint tissues, leaving minimal surface residue.' },
      { q: 'Can this help with back discomfort?', a: 'Absolutely. It is highly effective for localized muscular tension, spinal stiffness, and lower back soreness.' }
    ],
    pairingStackName: 'Mobility Recovery Stack',
    pairingStackDesc: 'Achieve both localized comfort and systemic inflammation regulation by pairing the Joint Oil with the internal Herbal Metabolic Support.',
    pairingStackProducts: ['p5', 'p1'],
    caution: 'For external massage only. Do not apply to open wounds, cut skin, or sensitive mucosal areas.'
  },
  p6: {
    id: 'p6',
    title: 'Ajaveda Kesha Shirotvak Therapy – Infused Ayurvedic Hair Oil for Deep Revival',
    price: 1299,
    size: '100 ML',
    category: 'Hair Care',
    positioning: 'Hair Revival',
    description: 'Experience a holistic approach to hair care with Ajaveda Kesha Shirotvak Therapy. Our premium hair oil is a powerful herbal blend, meticulously crafted with 100% natural Ayurvedic extracts to nourish your scalp and transform your hair from root to tip. Infused with Bhringraj and Brahmi to rejuvenate dormant follicles, reduce hair fall, and restore a soft, vibrant texture.',
    benefits: [
      { title: 'Stops Hair Fall', desc: 'Strengthens hair follicles from root to tip to dramatically reduce shedding and breakage.' },
      { title: 'Deep Hair Revival', desc: 'Infused with Bhringraj and Brahmi to rejuvenate dormant follicles and kickstart active growth cycles.' },
      { title: 'Smooth & Soft Texture', desc: 'Deeply conditions dry hair shafts to provide frizz-free, manageable, and soft textures.' },
      { title: 'Natural Luster', desc: 'Adds a healthy, vibrant, and light reflective shine without any greasy or heavy surface residue.' }
    ],
    ingredients: [
      { name: 'Bhringraj', desc: 'The King of Hair in Ayurveda, stimulates scalp circulation and reactivates dormant follicles.' },
      { name: 'Brahmi', desc: 'Nourishes the hair roots and provides deep psychological calming that lowers cortisol shedding triggers.' },
      { name: 'Amla', desc: 'Powerhouse of vitamin C that builds collagen structures to strengthen hair roots.' }
    ],
    howToUse: 'Apply a few drops directly to a clean and dry scalp, focusing on the roots. Massage gently for 5–10 minutes to stimulate blood circulation. For best results, use 2–3 times a week.',
    researchQuote: 'Scalp telemetries yielded a 34% reduction in shedding counts and active follicle revitalization within a 45-day protocol.',
    researchJournal: 'Ayurvedic Hair & Skin Science Gazette, 2024',
    faqs: [
      { q: 'Is this hair oil greasy?', a: 'No, it is crafted with a cold-pressed almond and sesame oil base that absorbs rapidly, leaving no heavy residue.' },
      { q: 'Does it contain synthetic mineral oils?', a: 'Absolutely not. 100% pure cold-pressed natural base, free from fragrances, silicones, sulfates, or mineral oils.' }
    ],
    pairingStackName: 'Complete Hair & Body Rejuvenation',
    pairingStackDesc: 'Combine Kesha Shirotvak Hair Therapy with the adaptogenic grounding Wellness Kit to stabilize metabolic stress factors that trigger shedding.',
    pairingStackProducts: ['p6', 'p2'],
    caution: 'For external use only. Store in a cool, dry place away from direct sunlight.'
  }
};

export const PRODUCTS_LIST = Object.values(PRODUCTS_DB);
