// Shared pure-TypeScript sample knowledge base for SevaiFlow AI.
// Used by both the frontend guidance views and the server-side Gemini Assistant.
// IMPORTANT: All rules, thresholds, timelines, and categories below are FICTIONAL SAMPLE DATA
// for an independent educational prototype. Never present them as official government rules.

export type LanguageCode = 'en' | 'ta' | 'hi';

export interface SampleServiceGuide {
  id: string;
  code: string;
  title: Record<LanguageCode, string>;
  summary: Record<LanguageCode, string>;
  sampleProcessingWindow: Record<LanguageCode, string>;
  wizardAvailable: boolean;
  sampleSteps: Record<LanguageCode, string[]>;
  sampleRulesSummary: Record<LanguageCode, string[]>;
  requiredDocCategoryIds: string[];
}

export interface SampleDocumentCategory {
  id: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  examples: Record<LanguageCode, string>;
  requiredForIncomeCert: boolean;
}

export const DEMO_HELPLINE_PLACEHOLDER = 'DEMO HELPLINE: 0000-000-0000 (Placeholder)';

export const PROTOTYPE_DISCLAIMER: Record<LanguageCode, string> = {
  en: 'Independent educational prototype. Not an official government portal. No real application is submitted, verified or approved. Sample rules and records are simulated.',
  ta: 'சுயாதீன கல்வி மாதிரி தளம். இது அதிகாரப்பூர்வ அரசு இணையதளம் அல்ல. எந்த உண்மையான விண்ணப்பமும் சமர்ப்பிக்கப்படவோ, சரிபார்க்கப்படவோ அல்லது அங்கீகரிக்கப்படவோ இல்லை. மாதிரி விதிகளும் பதிவுகளும் உருவகப்படுத்தப்பட்டவை.',
  hi: 'स्वतंत्र शैक्षिक प्रोटोटाइप। यह कोई आधिकारिक सरकारी पोर्टल नहीं है। कोई वास्तविक आवेदन जमा, सत्यापित या स्वीकृत नहीं किया जाता है। नमूना नियम और रिकॉर्ड सिम्युलेटेड हैं।',
};

export const SAMPLE_DOCUMENT_CATEGORIES: SampleDocumentCategory[] = [
  {
    id: 'address_proof',
    title: {
      en: 'Sample Address Proof Category',
      ta: 'மாதிரி முகவரி சான்று வகை',
      hi: 'नमूना पता प्रमाण श्रेणी',
    },
    description: {
      en: 'A simulated placeholder representing proof of local residence for practice only. Do not upload real identity documents.',
      ta: 'பயிற்சிக்காக மட்டும் உள்ளூர் வசிப்பிடச் சான்றைக் குறிக்கும் உருவகப்படுத்தப்பட்ட இடம். உண்மையான அடையாள ஆவணங்களைப் பதிவேற்ற வேண்டாம்.',
      hi: 'केवल अभ्यास के लिए स्थानीय निवास प्रमाण दर्शाने वाला सिम्युलेटेड स्थान। वास्तविक पहचान दस्तावेज़ अपलोड न करें।',
    },
    examples: {
      en: 'Simulated utility bill note, sample rental record, or fictional local address slip',
      ta: 'மாதிரி மின்சாரக் கட்டணக் குறிப்பு, மாதிரி வாடகைப் பதிவு அல்லது கற்பனை முகவரிச் சீட்டு',
      hi: 'सिम्युलेटेड बिजली बिल नोट, नमूना किराया रिकॉर्ड, या काल्पनिक स्थानीय पता पर्ची',
    },
    requiredForIncomeCert: true,
  },
  {
    id: 'income_declaration',
    title: {
      en: 'Sample Income Proof Category',
      ta: 'மாதிரி வருமானச் சான்று வகை',
      hi: 'नमूना आय प्रमाण श्रेणी',
    },
    description: {
      en: 'A simulated placeholder representing household income documentation. Never enter real salary slips or bank details.',
      ta: 'குடும்ப வருமான ஆவணத்தைக் குறிக்கும் உருவகப்படுத்தப்பட்ட இடம். உண்மையான சம்பளச் சீட்டுகள் அல்லது வங்கி விவரங்களை உள்ளிட வேண்டாம்.',
      hi: 'पारिवारिक आय दस्तावेज़ दर्शाने वाला सिम्युलेटेड स्थान। वास्तविक वेतन पर्ची या बैंक विवरण कभी दर्ज न करें।',
    },
    examples: {
      en: 'Simulated employer income note or fictional informal-sector earnings summary',
      ta: 'மாதிரி நிறுவன வருமானக் குறிப்பு அல்லது கற்பனை சுயதொழில் வருமானச் சுருக்கம்',
      hi: 'सिम्युलेटेड नियोक्ता आय नोट या काल्पनिक अनौपचारिक आय सारांश',
    },
    requiredForIncomeCert: true,
  },
  {
    id: 'self_declaration',
    title: {
      en: 'Sample Household Self-Declaration',
      ta: 'மாதிரி குடும்ப சுய-அறிவிப்பு',
      hi: 'नमूना पारिवारिक स्व-घोषणा',
    },
    description: {
      en: 'A simulated signed summary stating fictional household size and declared annual income for workflow testing.',
      ta: 'பணிச்செயல் சோதனைக்காக கற்பனை குடும்ப உறுப்பினர் எண்ணிக்கை மற்றும் ஆண்டு வருமானத்தைக் கூறும் மாதிரி சுய-அறிவிப்பு.',
      hi: 'वर्कफ़्लो परीक्षण के लिए काल्पनिक परिवार के आकार और घोषित वार्षिक आय का सिम्युलेटेड सारांश।',
    },
    examples: {
      en: 'Simulated declaration worksheet generated during practice walkthrough',
      ta: 'பயிற்சியின் போது உருவாக்கப்பட்ட மாதிரி அறிவிப்புத் தாள்',
      hi: 'अभ्यास के दौरान तैयार सिम्युलेटेड घोषणा पत्रक',
    },
    requiredForIncomeCert: true,
  },
  {
    id: 'applicant_photo',
    title: {
      en: 'Sample Applicant Photograph Slot',
      ta: 'மாதிரி விண்ணப்பதாரர் புகைப்பட இடம்',
      hi: 'नमूना आवेदक फ़ोटो स्लॉट',
    },
    description: {
      en: 'Optional simulated photo slot to preview how civic portals check attachment completeness without storing real photos.',
      ta: 'உண்மையான புகைப்படங்களைச் சேமிக்காமல் இணைப்பு முழுமையைப் பரிசோதிக்க உதவும் விருப்ப மாதிரி புகைப்பட இடம்.',
      hi: 'वास्तविक फ़ोटो संग्रहीत किए बिना संलग्नक पूर्णता जांचने के लिए वैकल्पिक सिम्युलेटेड फ़ोटो स्लॉट।',
    },
    examples: {
      en: 'Simulated placeholder attachment (no real image uploaded)',
      ta: 'உருவகப்படுத்தப்பட்ட மாதிரி இணைப்பு (உண்மையான படம் பதிவேற்றப்படாது)',
      hi: 'सिम्युलेटेड प्लेसहोल्डर अटैचमेंट (कोई वास्तविक फ़ोटो अपलोड नहीं)',
    },
    requiredForIncomeCert: false,
  },
];

export const SAMPLE_SERVICES: SampleServiceGuide[] = [
  {
    id: 'income_certificate',
    code: 'SRV-DEMO-INC',
    title: {
      en: 'Income Certificate (Demo Guidance)',
      ta: 'வருமானச் சான்றிதழ் (மாதிரி வழிகாட்டி)',
      hi: 'आय प्रमाण पत्र (डेमो मार्गदर्शन)',
    },
    summary: {
      en: 'Practice preparing applicant details, checking fictional sample income thresholds, and verifying simulated document completeness.',
      ta: 'விண்ணப்பதாரர் விவரங்களைத் தயாரித்தல், கற்பனை மாதிரி வருமான வரம்புகளைச் சரிபார்த்தல் மற்றும் மாதிரி ஆவண முழுமையைப் பயிற்சி செய்யுங்கள்.',
      hi: 'आवेदक विवरण तैयार करने, काल्पनिक नमूना आय सीमा जांचने और सिम्युलेटेड दस्तावेज़ पूर्णता सत्यापित करने का अभ्यास करें।',
    },
    sampleProcessingWindow: {
      en: 'Sample estimate: 5–7 simulated working days',
      ta: 'மாதிரி மதிப்பீடு: 5–7 உருவகப்படுத்தப்பட்ட வேலை நாட்கள்',
      hi: 'नमूना अनुमान: 5–7 सिम्युलेटेड कार्य दिवस',
    },
    wizardAvailable: true,
    sampleSteps: {
      en: [
        'Enter fictional applicant profile and local residential area details (no real Aadhaar or bank info).',
        'Provide simulated household size, occupation group, and declared annual income figure.',
        'Mark simulated supporting document categories in the checklist.',
        'Review the deterministic sample completeness & rule check before generating a demo reference number.',
      ],
      ta: [
        'கற்பனை விண்ணப்பதாரர் விவரங்கள் மற்றும் உள்ளூர் முகவரிப் பகுதியை உள்ளிடவும் (உண்மையான ஆதார் அல்லது வங்கி விவரங்கள் வேண்டாம்).',
        'உருவகப்படுத்தப்பட்ட குடும்ப அளவு, தொழில் வகை மற்றும் அறிவிக்கப்பட்ட ஆண்டு வருமானத்தைக் குறிப்பிடவும்.',
        'ஆவணச் சரிபார்ப்புப் பட்டியலில் மாதிரி துணை ஆவண வகைகளைத் தேர்வு செய்யவும்.',
        'மாதிரி குறிப்பு எண்ணை உருவாக்கும் முன் முழுமை மற்றும் மாதிரி விதி சரிபார்ப்பை மதிப்பாய்வு செய்யவும்.',
      ],
      hi: [
        'काल्पनिक आवेदक प्रोफ़ाइल और स्थानीय निवास क्षेत्र विवरण दर्ज करें (कोई वास्तविक आधार या बैंक जानकारी नहीं)।',
        'सिम्युलेटेड परिवार का आकार, व्यवसाय श्रेणी और घोषित वार्षिक आय दर्ज करें।',
        'दस्तावेज़ चेकलिस्ट में सिम्युलेटेड सहायक दस्तावेज़ श्रेणियाँ चिह्नित करें।',
        'डेमो संदर्भ संख्या बनाने से पहले पूर्णता और नमूना नियम जांच की समीक्षा करें।',
      ],
    },
    sampleRulesSummary: {
      en: [
        'Fictional Sample Rule A: Simulated annual household income ≤ ₹3,00,000 maps to Sample Priority/Fee-Waiver bracket; ≤ ₹8,00,000 maps to Sample Standard bracket.',
        'Fictional Sample Rule B: Simulated duration at current local address should be at least 1 year.',
        'Fictional Sample Rule C: All 3 required sample document categories (Address Proof, Income Proof, Self-Declaration) must be marked ready for 100% completeness.',
      ],
      ta: [
        'கற்பனை மாதிரி விதி A: ஆண்டு குடும்ப வருமானம் ≤ ₹3,00,000 எனில் மாதிரி முன்னுரிமைப் பிரிவு; ≤ ₹8,00,000 எனில் மாதிரி பொதுப் பிரிவு.',
        'கற்பனை மாதிரி விதி B: தற்போதைய உள்ளூர் முகவரியில் வசிக்கும் காலம் குறைந்தது 1 ஆண்டு இருக்க வேண்டும்.',
        'கற்பனை மாதிரி விதி C: 100% முழுமைக்கு 3 தேவையான மாதிரி ஆவண வகைகளும் தயாராகக் குறிக்கப்பட வேண்டும்.',
      ],
      hi: [
        'काल्पनिक नमूना नियम A: सिम्युलेटेड वार्षिक पारिवारिक आय ≤ ₹3,00,000 नमूना प्राथमिकता श्रेणी और ≤ ₹8,00,000 नमूना सामान्य श्रेणी में आती है।',
        'काल्पनिक नमूना नियम B: वर्तमान स्थानीय पते पर निवास अवधि कम से कम 1 वर्ष होनी चाहिए।',
        'काल्पनिक नमूना नियम C: 100% पूर्णता के लिए तीनों आवश्यक नमूना दस्तावेज़ श्रेणियाँ तैयार चिह्नित होनी चाहिए।',
      ],
    },
    requiredDocCategoryIds: ['address_proof', 'income_declaration', 'self_declaration'],
  },
  {
    id: 'residence_certificate',
    code: 'SRV-DEMO-RES',
    title: {
      en: 'Residence Certificate (Sample Overview)',
      ta: 'வசிப்பிடச் சான்றிதழ் (மாதிரி அறிமுகம்)',
      hi: 'निवास प्रमाण पत्र (नमूना अवलोकन)',
    },
    summary: {
      en: 'Understand sample steps and typical document categories used when preparing a local residence guidance packet.',
      ta: 'உள்ளூர் வசிப்பிட வழிகாட்டி தொகுப்பைத் தயாரிக்கப் பயன்படும் மாதிரி படிகள் மற்றும் ஆவண வகைகளைப் புரிந்து கொள்ளுங்கள்.',
      hi: 'स्थानीय निवास मार्गदर्शन पैकेट तैयार करते समय उपयोग होने वाले नमूना चरणों और दस्तावेज़ श्रेणियों को समझें।',
    },
    sampleProcessingWindow: {
      en: 'Sample estimate: 7–10 simulated working days',
      ta: 'மாதிரி மதிப்பீடு: 7–10 உருவகப்படுத்தப்பட்ட வேலை நாட்கள்',
      hi: 'नमूना अनुमान: 7–10 सिम्युलेटेड कार्य दिवस',
    },
    wizardAvailable: false,
    sampleSteps: {
      en: [
        'Check fictional local residency duration guidelines (sample threshold: 3+ years in district).',
        'Gather sample address proof and household self-declaration placeholders.',
        'Verify details with a verified official portal when applying in real life.',
      ],
      ta: [
        'கற்பனை உள்ளூர் வசிப்பிட கால வழிகாட்டிகளைச் சரிபார்க்கவும் (மாதிரி வரம்பு: மாவட்டத்தில் 3+ ஆண்டுகள்).',
        'மாதிரி முகவரிச் சான்று மற்றும் குடும்ப சுய-அறிவிப்பு இடங்களைத் தயாரிக்கவும்.',
        'உண்மையில் விண்ணப்பிக்கும்போது அதிகாரப்பூர்வ இணையதளத்தில் விவரங்களைச் சரிபார்க்கவும்.',
      ],
      hi: [
        'काल्पनिक स्थानीय निवास अवधि दिशानिर्देश जांचें (नमूना सीमा: जिले में 3+ वर्ष)।',
        'नमूना पता प्रमाण और पारिवारिक स्व-घोषणा प्लेसहोल्डर तैयार करें।',
        'वास्तव में आवेदन करते समय आधिकारिक सरकारी पोर्टल से विवरण सत्यापित करें।',
      ],
    },
    sampleRulesSummary: {
      en: [
        'Fictional Sample Rule: Simulated continuous local residence of at least 3 years.',
        'Sample Note: Full interactive wizard in this prototype is currently built for the Income Certificate demo workflow.',
      ],
      ta: [
        'கற்பனை மாதிரி விதி: குறைந்தது 3 ஆண்டுகள் தொடர்ச்சியான உள்ளூர் வசிப்பு.',
        'மாதிரி குறிப்பு: இந்த மாதிரியில் முழு படிநிலை விண்ணப்பப் படிவம் தற்போது வருமானச் சான்றிதழுக்காக உருவாக்கப்பட்டுள்ளது.',
      ],
      hi: [
        'काल्पनिक नमूना नियम: कम से कम 3 वर्षों का निरंतर स्थानीय निवास।',
        'नमूना नोट: इस प्रोटोटाइप में पूर्ण इंटरैक्टिव विज़ार्ड वर्तमान में आय प्रमाण पत्र डेमो के लिए बनाया गया है।',
      ],
    },
    requiredDocCategoryIds: ['address_proof', 'self_declaration'],
  },
  {
    id: 'senior_support',
    code: 'SRV-DEMO-SNR',
    title: {
      en: 'Senior Citizen Assistance (Sample Overview)',
      ta: 'மூத்த குடிமக்கள் உதவி (மாதிரி அறிமுகம்)',
      hi: 'वरिष्ठ नागरिक सहायता (नमूना अवलोकन)',
    },
    summary: {
      en: 'Explore sample guidance for understanding age and household preparedness steps before visiting an official office.',
      ta: 'அதிகாரப்பூர்வ அலுவலகத்தை அணுகுவதற்கு முன் வயது மற்றும் குடும்பத் தயாரிப்பு படிகளைப் புரிந்துகொள்ள மாதிரி வழிகாட்டியைப் பாருங்கள்.',
      hi: 'आधिकारिक कार्यालय जाने से पहले आयु और पारिवारिक तैयारी चरणों को समझने के लिए नमूना मार्गदर्शन देखें।',
    },
    sampleProcessingWindow: {
      en: 'Sample estimate: 10–14 simulated working days',
      ta: 'மாதிரி மதிப்பீடு: 10–14 உருவகப்படுத்தப்பட்ட வேலை நாட்கள்',
      hi: 'नमूना अनुमान: 10–14 सिम्युलेटेड कार्य दिवस',
    },
    wizardAvailable: false,
    sampleSteps: {
      en: [
        'Review sample age and income readiness criteria.',
        'Organize sample address and household declaration categories.',
        'Use the AI Citizen Assistant to translate guidance into Tamil, Hindi, or English.',
      ],
      ta: [
        'மாதிரி வயது மற்றும் வருமானத் தயார்நிலை விதிகளை மதிப்பாய்வு செய்யவும்.',
        'மாதிரி முகவரி மற்றும் குடும்ப அறிவிப்பு வகைகளை ஒழுங்கமைக்கவும்.',
        'தமிழ், இந்தி அல்லது ஆங்கிலத்தில் வழிகாட்டுதலைப் பெற AI குடிமக்கள் உதவியாளரைப் பயன்படுத்தவும்.',
      ],
      hi: [
        'नमूना आयु और आय तैयारी मानदंडों की समीक्षा करें।',
        'नमूना पता और पारिवारिक घोषणा श्रेणियों को व्यवस्थित करें।',
        'तमिल, हिंदी या अंग्रेज़ी में मार्गदर्शन पाने के लिए AI नागरिक सहायक का उपयोग करें।',
      ],
    },
    sampleRulesSummary: {
      en: [
        'Fictional Sample Rule: Simulated applicant age 60 years or above.',
        'Sample Note: Always confirm actual scheme eligibility on verified official government websites.',
      ],
      ta: [
        'கற்பனை மாதிரி விதி: விண்ணப்பதாரர் வயது 60 அல்லது அதற்கு மேல்.',
        'மாதிரி குறிப்பு: உண்மையான திட்டத் தகுதியை எப்போதும் அதிகாரப்பூர்வ அரசு இணையதளங்களில் உறுதிப்படுத்தவும்.',
      ],
      hi: [
        'काल्पनिक नमूना नियम: सिम्युलेटेड आवेदक की आयु 60 वर्ष या अधिक।',
        'नमूना नोट: वास्तविक योजना पात्रता की पुष्टि हमेशा आधिकारिक सरकारी वेबसाइटों पर करें।',
      ],
    },
    requiredDocCategoryIds: ['address_proof', 'income_declaration', 'self_declaration'],
  },
];

export function buildAssistantKnowledgeContext(): string {
  return `
SEVAIFLOW AI — SAMPLE PROTOTYPE KNOWLEDGE BASE (STRICT GROUNDING SOURCE)

IDENTITY & DISCLAIMER:
- Product Name: SevaiFlow AI ("Government services, made simpler.")
- Nature: Independent educational prototype for problem statement B2 (AI for the government office).
- Mandatory Truth: This is NOT an official government portal. No real application is submitted, verified, or approved. All rules, thresholds, timelines, and records are fictional and simulated.
- Helpline Placeholder: ${DEMO_HELPLINE_PLACEHOLDER}. It is NOT a real or emergency number. Never invent a real helpline number or official phone number.
- Privacy Rule: Users must NEVER enter real Aadhaar numbers, PAN numbers, bank account numbers, or real identity documents.

AVAILABLE DEMO WORKFLOWS IN THIS APP:
1. Income Certificate (Demo Guidance) [Interactive 4-step wizard available in "Apply for a Service"]:
   - Step 1: Fictional applicant details (full name, district/zone, simulated years at current address, contact placeholder).
   - Step 2: Simulated household details (household size, occupation category, declared annual income in INR, purpose of certificate).
   - Step 3: Simulated document checklist (toggle simulated ready/uploaded states for Sample Address Proof Category, Sample Income Proof Category, Sample Household Self-Declaration, and optional Sample Applicant Photograph Slot).
   - Step 4: Deterministic Eligibility & Completeness Review, then submit to generate a unique demo reference number (SF-DEMO-YYYY-XXXX) stored in browser localStorage.
   - Fictional Sample Rules (SIMULATED ONLY — NOT LEGAL RULES):
     * Completeness: Requires applicant name, district, valid years at address, household size >= 1, occupation, purpose, annual income >= 0, and 3 required sample document categories (Address Proof, Income Proof, Self-Declaration).
     * Fictional Sample Income Thresholds:
       - Annual household income <= ₹3,00,000: Meets fictional "Sample Priority / Fee-Waiver Category" criteria.
       - Annual household income > ₹3,00,000 and <= ₹8,00,000: Meets fictional "Sample Standard Income Certificate Category" criteria.
       - Annual household income > ₹8,00,000: Exceeds fictional sample income ceiling; flagged as "Needs Review Against Sample Rules".
     * Fictional Sample Residency Threshold: Simulated duration at current address >= 1 year.
   - Sample Simulated Processing Estimate: 5–7 simulated working days.

2. Residence Certificate (Sample Overview) [Guidance only, no full wizard yet]:
   - Fictional Sample Rule: Simulated continuous local residence of at least 3 years.
   - Sample Document Categories: Sample Address Proof Category, Sample Household Self-Declaration.
   - Sample Simulated Processing Estimate: 7–10 simulated working days.

3. Senior Citizen Assistance (Sample Overview) [Guidance only, no full wizard yet]:
   - Fictional Sample Rule: Simulated applicant age 60 years or above.
   - Sample Document Categories: Sample Address Proof Category, Sample Income Proof Category, Sample Household Self-Declaration.
   - Sample Simulated Processing Estimate: 10–14 simulated working days.

APPLICATION TRACKING & OFFICER DEMO WORKFLOW:
- Application Tracker ("My Applications"): Displays demo applications saved in browser localStorage with reference numbers and four possible simulated statuses:
  1. Draft
  2. Submitted (Demo)
  3. Under Review (Demo)
  4. More Information Required (Demo)
- Officer Dashboard (Demo Role): Allows testing how a public office reviews simulated applications, filters by status or completeness, checks missing information, adds simulated remarks, and updates demo statuses.
- Analytics: Computes totals, status distribution, average completeness, and sample rule readiness directly from the stored demo records.
- Languages Supported: English, Tamil (தமிழ்), and Hindi (हिन्दी).

STRICT SAFETY & ACCURACY RULES FOR YOUR RESPONSES:
1. ONLY use facts from this knowledge base and the user's current simulated workspace summary provided in the request.
2. If the user asks about real-world state/central laws, actual government schemes not listed here, official fees, real portal URLs, official office addresses, real helpline numbers, or legal eligibility, clearly state that this information is not in SevaiFlow AI's sample knowledge base and advise verifying with an official government portal or office.
3. NEVER invent official rules, fees, legal clauses, phone numbers, or guarantee eligibility or approval.
4. Keep explanations simple, warm, clear, structured (short paragraphs or bullet points), and accessible for everyday citizens.
5. Always respond in the user's requested language.
`.trim();
}
