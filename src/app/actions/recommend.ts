'use server';

export interface RecommendationData {
  blueprint: string;
  recommendedStackName: string;
  recommendedProducts: string[]; // ['p1', 'p3', 'p2'] etc.
  lifestyleTips: string[];
  suggestedCareTier?: string; // 'Integrated Care (with medicine)' | 'Insulin Assist (for Insulin users)' | 'Restorative Balance (no medicine)'
}

export async function getPersonalizedRecommendation(
  concern: string,
  bloodGroup: string,
  lifestyle: string,
  goals: string[]
): Promise<RecommendationData> {
  const apiKey = process.env.GEMINI_API_KEY;
  
  const systemPrompt = `You are a premium Ayurvedic wellness recommendation engine for AJAVEDA.
Based on the user's wellness profile, recommend the most suitable AJAVEDA wellness products and combinations.
Focus on holistic wellness support, lifestyle alignment, and scientific traditional positioning.
STRICT COMPLIANCE RULES:
- Do not make diabetes cure claims (e.g. do not say "reverses diabetes", "cures blood sugar issues").
- Position products as wellness support (e.g., "supports healthy blood glucose levels already within the normal range", "supports insulin sensitivity", "promotes metabolic vitality").
- Use responsible wellness language.
- Avoid medical diagnosis positioning.
- Present personalization carefully.

User Profile:
- Primary Wellness Concern: ${concern}
- Blood Group: ${bloodGroup}
- Lifestyle: ${lifestyle}
- Wellness Goals: ${goals.join(', ')}

Your recommendation MUST select one of these three pre-defined stacks:
1. "Metabolic Wellness Stack" - for Blood Sugar Balance, Metabolic Health, Energy & Metabolism. Highly recommended if concern is Blood Sugar or metabolic related. Includes products: "Herbal Diabetes Reversal Supplement (Blood Group)" (id: p1), "Herbal Fasting Powder" (id: p3), "AJAVEDA Wellness Kit" (id: p2).
2. "Digestive Wellness Stack" - for Digestive Health, metabolic cleansing, or better gut comfort. Includes products: "Herbal Constipation Medicine" (id: p4), "Herbal Fasting Powder" (id: p3).
3. "Mobility Recovery Stack" - for Joint Support, joint mobility, or structural relief. Includes products: "Herbal Joint Pain Relief Oil" (id: p5), "Herbal Diabetes Reversal Supplement (Blood Group)" (id: p1).

For the main supplement (id: p1), you must suggest one of these Care Tiers based on their profile:
- "Integrated Care (with medicine)": If user takes generic medication for metabolic/blood sugar concerns.
- "Insulin Assist (for Insulin users)": If user explicitly mentions active insulin injections or heavy insulin dependence.
- "Restorative Balance (no medicine)": If user does not take pharmaceutical therapeutics and seeks an organic balance.

Respond ONLY with a valid JSON object matching the following structure:
{
  "blueprint": "A beautiful, premium, poetically written but scientifically grounded description (2-3 paragraphs) detailing the user's Ayurvedic metabolic state (referencing Doshas: Vata, Pitta, or Kapha as appropriate for their concern/lifestyle) and explaining why this curated stack supports their unique system.",
  "recommendedStackName": "Metabolic Wellness Stack | Digestive Wellness Stack | Mobility Recovery Stack",
  "recommendedProducts": ["p1", "p3", "p2"], // list matching product IDs
  "lifestyleTips": [
    "A custom tip tailored to their ${lifestyle} lifestyle.",
    "A custom tip related to their blood group ${bloodGroup}.",
    "A traditional Ayurvedic dinacharya (daily routine) tip matching their goals."
  ],
  "suggestedCareTier": "Integrated Care (with medicine) | Insulin Assist (for Insulin users) | Restorative Balance (no medicine)"
}`;

  if (apiKey) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemPrompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1000,
            responseMimeType: "application/json"
          }
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(text.trim());
          if (parsed.blueprint && parsed.recommendedStackName && parsed.recommendedProducts) {
            return parsed as RecommendationData;
          }
        }
      }
    } catch (e) {
      console.error("Gemini API call failed, falling back to algorithmic recommendations:", e);
    }
  }

  // Robust, premium algorithmic fallback if API is not available or fails
  let recommendedStackName = "Metabolic Wellness Stack";
  let recommendedProducts = ["p1", "p3", "p2"];
  let blueprint = "";
  let lifestyleTips: string[] = [];
  let suggestedCareTier = "Integrated Care (with medicine)";

  const lowerConcern = concern.toLowerCase();
  
  if (lowerConcern.includes("insulin")) {
    suggestedCareTier = "Insulin Assist (for Insulin users)";
  } else if (lowerConcern.includes("no medicine") || lowerConcern.includes("natural") || lowerConcern.includes("pure")) {
    suggestedCareTier = "Restorative Balance (no medicine)";
  }

  if (lowerConcern.includes("digest") || lowerConcern.includes("stomach") || lowerConcern.includes("constipation")) {
    recommendedStackName = "Digestive Wellness Stack";
    recommendedProducts = ["p4", "p3"];
    blueprint = `Your metabolic blueprint reveals a Pitta-dominant digestive profile experiencing minor energetic dampening, or 'Manda Agni'. In Ayurvedic tradition, optimal health begins in the gut; when digestive heat is compromised, metabolic impurities accumulate. 
    
    The AJAVEDA Digestive Wellness Stack has been meticulously balanced to rekindle your digestive fire and ease transit. By pairing our targeted traditional gut formulation with the cellular cleansing of the Herbal Fasting Powder, this stack purges digestive stagnation, restores systemic flow, and helps you achieve sustained lightness and vitality.`;
    
    lifestyleTips = [
      `Since you live a ${lifestyle.toLowerCase()} lifestyle, dedicate 10 minutes after lunch to sit in Vajrasana (thunderbolt pose) to naturally stimulate digestive circulation.`,
      `For Blood Group ${bloodGroup}, emphasize warm, lightly spiced teas (such as ginger and fennel) to stabilize gut pH and soothe the mucosal lining.`,
      `Sip warm water continuously throughout the day, and avoid consuming ice-cold liquids which extinguish your internal digestive fire (Agni).`
    ];
  } else if (lowerConcern.includes("joint") || lowerConcern.includes("pain") || lowerConcern.includes("mobility") || lowerConcern.includes("bone")) {
    recommendedStackName = "Mobility Recovery Stack";
    recommendedProducts = ["p5", "p1"];
    blueprint = `Your profile highlights an accumulation of Vata dosha within the skeletal and joint tissue (Sandhi Vata), often exacerbated by systemic metabolic friction. Vata, representing air and ether, brings dryness, coldness, and loss of fluidity when out of equilibrium, leading to Joint stiffness.
    
    The AJAVEDA Mobility Recovery Stack is designed to deliver both local and systemic rejuvenation. Our therapeutic Joint Pain Relief Oil deeply penetrates tissues to soothe inflammation and lubricate the joints locally. Concurrently, the Herbal Diabetes Reversal Supplement works internally to regulate systemic metabolic markers and soothe oxidative stress, restoring free-flowing movement and natural vitality to your daily life.`;

    lifestyleTips = [
      `To complement your ${lifestyle.toLowerCase()} lifestyle, incorporate low-impact mobility drills or joint rotation practices (Sukshma Vyayama) daily to keep synovial fluid circulating.`,
      `For blood type ${bloodGroup}, prioritizing warm, cooked, nourishing foods cooked with high-quality sesame or mustard oil will provide the systemic grounding your joints require.`,
      `Perform a gentle warm-oil self-massage (Abhyanga) on your knees and back before bathing to create a protective barrier against Vata dryness.`
    ];
  } else {
    // Metabolic, Blood sugar, General Wellness
    recommendedStackName = "Metabolic Wellness Stack";
    recommendedProducts = ["p1", "p3", "p2"];
    blueprint = `Your assessment reveals a Kapha-dominant metabolic baseline requiring intelligent cellular stimulation. In the modern Ayurvedic paradigm, blood sugar balance and metabolic health are heavily influenced by the quality of 'Medas Dhatu' (fat tissue) and 'Agni' (metabolic heat). A sluggish metabolism can lead to stagnation, reducing the body's natural insulin sensitivity.
    
    The AJAVEDA Metabolic Wellness Stack offers a scientific-traditional masterclass in metabolic harmony. The Herbal Diabetes Reversal Supplement harnesses active bitters like Giloy and Jamun to promote healthy glucose absorption and enhance pancreatic vitality. Synergized with the Herbal Fasting Powder to support cellular autophagy during your fasting windows, and the AJAVEDA Wellness Kit to introduce foundational herbs, this stack delivers comprehensive daily support to help you reclaim peak metabolic vitality.`;

    lifestyleTips = [
      lifestyle.toLowerCase() === 'sedentary'
        ? "To activate your metabolism, take a brisk 15-minute walk immediately following your largest meal of the day, helping to clear excess postprandial glucose."
        : `To sustain your ${lifestyle.toLowerCase()} lifestyle, ensure you schedule adequate rest periods; excessive physical exertion can deplete Ojas (vital energy) and trigger metabolic cortisol spikes.`,
      `With blood group ${bloodGroup}, lean towards a diet rich in leafy greens, clean lean proteins, and organic cruciferous vegetables to optimize your specific glycemic response.`,
      `Implement a brief 12-to-14 hour overnight fasting window, letting the Herbal Fasting Powder support your cellular rejuvenation before breakfast.`
    ];
  }

  return {
    blueprint,
    recommendedStackName,
    recommendedProducts,
    lifestyleTips,
    suggestedCareTier
  };
}
