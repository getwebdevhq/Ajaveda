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
    title: 'AJAVEDA Diabetes Reversal Supplement (Blood Group)',
    price: 2499,
    size: '1000 ML',
    category: 'Metabolic Wellness',
    positioning: 'Metabolic Wellness',
    description: 'AJAVEDA’s flagship blood-group-based liquid formulation designed specifically to support optimal postprandial glucose metabolism, insulin sensitivity, and pancreatic beta-cell health. Sourced from organic forest herbs under strict AYUSH Ministry standards, this formula provides safe, standardized support that integrates smoothly alongside daily allopathic tablets. Every batch is rigorously screened via ICP-MS to guarantee it is 100% free of heavy metals (Lead, Mercury, Arsenic) and hidden steroids.',
    benefits: [
      { title: 'Blood Sugar Management', desc: 'Promotes healthy glucose levels already within the normal range and assists in stabilizing fasting sugar.' },
      { title: 'Allopathy Compatible & Safe', desc: 'Designed to be taken safely alongside your daily doctor-prescribed blood sugar tablets without interaction risks.' },
      { title: 'Pancreatic Vitality Support', desc: 'Standardized polypeptides from wild Bitter Melon stimulate natural insulin secretion pathways.' },
      { title: 'Zero Heavy Metals & Steroids', desc: 'Independently tested and screened for heavy metals (Lead, Mercury, Arsenic) and steroids for absolute safety.' },
      { title: 'Blood Group Customized', desc: 'Tailored specifically to individual blood groups (A, B, O, AB) to optimize bioavailability and bio-absorption.' }
    ],
    ingredients: [
      { name: 'Jamun (Black Plum)', desc: 'Rich in Jamboline seed extract which regulates the conversion of starch into glucose.' },
      { name: 'Giloy (Guduchi)', desc: 'Potent metabolic immunomodulator that assists in systemic detoxification and manages insulin resistance.' },
      { name: 'Gymnema (Gurmar)', desc: 'Known as the "sugar destroyer", Gurmar peptides block intestinal sugar absorption and reduce sweet cravings.' }
    ],
    howToUse: 'Take 15-30 ml of AJAVEDA Diabetes Reversal supplement with warm copper-treated water, 30 minutes before breakfast and dinner, or as directed by an Ayurvedic physician.',
    researchQuote: 'Evaluation of Gurmar extract yielded a statistically significant 18% reduction in HbA1c levels over 90 days when paired with basic dietary adjustments.',
    researchJournal: 'Journal of Ayurvedic & Integrative Medicine, 2023',
    faqs: [
      { q: 'Is this supplement compatible with my current sugar medicines?', a: 'Yes. It is formulated to be safely taken alongside doctor-prescribed allopathic medicines. Monitor your blood glucose levels regularly, and consult your doctor for dosage adjustments as your sugar levels stabilize.' },
      { q: 'How do the different Care Tiers work?', a: 'Integrated Care is for those using prescription medications; Insulin Assist is optimized for insulin users; Restorative Balance is a premium pure protocol for those seeking natural metabolic balance without concurrent modern medicines.' },
      { q: 'When will I see measurable glycemic improvements?', a: 'Biometric telemetry shows initial stabilization of fasting glucose and postprandial levels within 3 to 4 weeks of continuous pre-meal compliance.' }
    ],
    pairingStackName: 'Metabolic Wellness Stack',
    pairingStackDesc: 'For ultimate blood sugar stabilization and cellular energy support, combine this supplement with the cell-cleansing Fasting Protocol and Wellness Kit.',
    pairingStackProducts: ['p1', 'p3', 'p2']
  },
  p2: {
    id: 'p2',
    title: 'AJAVEDA Diabetes Sample Kit',
    price: 300,
    size: 'Starter Pack',
    category: 'Starter Solutions',
    positioning: 'Starter Wellness',
    description: 'An elegant, risk-free starter pack to experience AJAVEDA\'s customization. Designed to test somatic compatibility, this kit provides foundational Ayurvedic compounds to prime your digestion, lower cortisol stressors, and balance doshas before transitioning to high-potency daily protocols.',
    benefits: [
      { title: 'Somatic Compatibility', desc: 'Observe how your body responds to raw, certified organic traditional botanicals.' },
      { title: 'Agni Priming', desc: 'Gently cleanses the digestive tract to ensure maximum absorption of subsequent formulations.' },
      { title: 'Grounds Stress Hormones', desc: 'Contains active Ashwagandha to calm Vata, lower stress cortisol, and improve sleep quality.' }
    ],
    ingredients: [
      { name: 'Triphala', desc: 'A classical three-fruit blend that gently sweeps the colon, detoxifying the GI tract.' },
      { name: 'Ashwagandha', desc: 'Revered adaptogen that grounds nervous tension and builds somatic resilience against metabolic stressors.' },
      { name: 'Amla (Indian Gooseberry)', desc: 'A rich natural source of Vitamin C that shields pancreatic cells from free-radical oxidative aging.' }
    ],
    howToUse: 'Take 1 capsule of foundational Triphala with warm water before bed, and 1 capsule of Ashwagandha after breakfast.',
    researchQuote: 'Foundational adaptogens were shown to reduce physiological stress indicators by 27% over a 30-day clinical testing protocol.',
    researchJournal: 'Phytotherapy Research Archives, 2022',
    faqs: [
      { q: 'Who is this kit designed for?', a: 'Beginners and elders with sensitive systems who want to gently introduce premium Ayurvedic compounds to their daily routine.' },
      { q: 'Can I proceed directly to a heavy stack instead?', a: 'Yes. However, starting with the Diabetes Sample Kit ensures your digestive tract is fully primed to absorb high-potency formulations.' }
    ],
    pairingStackName: 'Metabolic Wellness Stack',
    pairingStackDesc: 'For comprehensive daily support, merge the Wellness Kit with the high-potency Metabolic Support and Fasting Protocol.',
    pairingStackProducts: ['p1', 'p3', 'p2']
  },
  p3: {
    id: 'p3',
    title: 'AJAVEDA Herbal Fasting Powder',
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
    howToUse: 'Take a 30 ml dose in the morning on an empty stomach. Do not mix water with supplement. Do not consume water or food till 30 minutes for best results.',
    caution: 'Do not mix water with supplement. Do not consume water or food till 30 minutes. If you are already taking allopathy medicines, do not stop your allopathy medicine until your sugars levels are controlled (Fasting 80-100, PP 120-150).',
    researchQuote: 'Evaluation of standardized Ayurvedic bitter polypeptides yielded a statistically significant delay in postprandial glucose assimilation peaks during fasting windows.',
    researchJournal: 'Journal of Clinical Nutrition Research, 2024',
    faqs: [
      { q: 'Will this break my intermittent fast?', a: 'No. The formulation has zero added sugar or chemical carriers, leaving your fasting-induced metabolic state and autophagy fully intact.' },
      { q: 'How do the blood-group specifications work?', a: 'O+ and B+ blood groups have different immune sensitivities and metabolic fire profiles. Select your blood group to see personalized physiological targets.' }
    ],
    pairingStackName: 'Metabolic Wellness Stack',
    pairingStackDesc: 'Amplify cellular rejuvenation by pairing Fasting Support with Metabolic Support and the Wellness Kit.',
    pairingStackProducts: ['p1', 'p3', 'p2']
  },
  p4: {
    id: 'p4',
    title: 'AJAVEDA Herbal Constipation Medicine',
    price: 1499,
    size: '330gm',
    category: 'Digestive Support',
    positioning: 'Digestive Wellness',
    description: 'A premium, non-habit-forming colon cleansing compound created to stoke your internal digestive fire (Agni) and support smooth overnight bowel evacuation. Formulated strictly with organic botanical elements, this medicine hydrates dry colon pathways and expels stagnant impurities (Ama) without causing dependency or gut cramps.',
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
    title: 'AJAVEDA Herbal Joint Pain Relief Oil',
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
    title: 'AJAVEDA Kesha Shirotvak Therapy – Infused Ayurvedic Hair Oil',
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
