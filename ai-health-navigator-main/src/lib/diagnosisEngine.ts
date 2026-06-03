import trainedModel from "../../artifacts/diagnosis/diagnosis-model.json";
import type { SupportedLanguage } from "@/lib/i18n";
import type { ChatMessage, CheckupResult, DiseasePrediction } from "@/store/appStore";

type TrainedDisease = {
  disease: string;
  category: string;
  severity: string;
  symptoms: Record<string, number>;
  follow_up_questions: string[];
  certainty_factor: number;
  csv_symptoms?: string[];
};

type TrainedQuestionRule = {
  if_symptoms: string[];
  ask: string;
};

type TrainedModelShape = {
  metadata: {
    trainedAt: string;
    version: string;
    sourceKnowledgeBase: string;
    sourceSymptomsCsv: string;
  };
  diseases: TrainedDisease[];
  question_rules: TrainedQuestionRule[];
};

type DiseaseProfile = {
  disease: string;
  category: string;
  severity: "low" | "moderate" | "high";
  certaintyFactor: number;
  symptoms: Record<string, number>;
  followUpQuestions: string[];
  csvSymptoms: string[];
};

type RankedDisease = {
  profile: DiseaseProfile;
  score: number;
  matched: string[];
  missing: string[];
  explanation: string;
  followUpQuestion?: string;
};

type XgboostPrediction = {
  rank: number;
  diseaseName: string;
  score: number;
  symptoms: string[];
  explanation?: string;
};

type XgboostResponse = {
  predictions: XgboostPrediction[];
};

export type DiagnosisInference = {
  diseaseName: string;
  confidence: number;
  conditionLevel: CheckupResult["conditionLevel"];
  healthScore: number;
  symptoms: string[];
  matchedSymptoms: string[];
  followUpQuestion?: string;
  safetyTips: string[];
  assistantReply: string;
  shouldAskFollowUp: boolean;
};

const TRAINED_MODEL = trainedModel as unknown as TrainedModelShape;

const normalizeText = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[_-]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const severityMap: Record<string, DiseaseProfile["severity"]> = {
  "common cold": "low",
  flu: "moderate",
  "covid-19": "high",
  pneumonia: "high",
  asthma: "high",
  bronchitis: "moderate",
  migraine: "moderate",
  dengue: "high",
  typhoid: "high",
  malaria: "high",
  "food poisoning": "moderate",
  gastritis: "moderate",
  diabetes: "high",
  hypertension: "high",
  allergies: "low",
};

const diseaseTipLibrary: Record<string, string[]> = {
  respiratory: [
    "Stay hydrated and rest.",
    "Monitor breathing difficulty or chest pain closely.",
    "Seek urgent care if symptoms worsen quickly.",
  ],
  infectious: [
    "Rest, hydrate, and monitor temperature.",
    "Avoid self-medicating with antibiotics.",
    "Seek medical care if fever stays high or symptoms intensify.",
  ],
  digestive: [
    "Drink fluids or oral rehydration solution.",
    "Eat light, bland food until symptoms settle.",
    "Get medical help if vomiting or diarrhea persists.",
  ],
  chronic: [
    "Follow up with a doctor for long-term management.",
    "Track symptoms and avoid skipping prescribed treatment.",
    "Monitor for any sudden deterioration.",
  ],
  general: [
    "Rest and keep a close eye on symptom progression.",
    "Book a doctor visit if the condition does not improve.",
    "Keep hydration and nutrition steady.",
  ],
};

const symptomAliases: Record<string, string[]> = {
  fever: ["fever", "high fever", "mild fever", "prolonged fever", "recurring fever", "temperature"],
  chills: ["chills", "shivering"],
  cough: ["cough", "coughing"],
  mucus: ["mucus", "phlegm", "sputum"],
  fatigue: ["fatigue", "tired", "tiredness", "exhaustion", "weakness"],
  headache: ["headache", "head pain", "migraine"],
  body_pain: ["body pain", "body ache", "body_pain", "body ache"],
  joint_pain: ["joint pain", "joint ache"],
  sore_throat: ["sore throat", "throat pain"],
  runny_nose: ["runny nose", "stuffy nose", "nasal discharge"],
  sneezing: ["sneezing", "sneeze"],
  breathing_difficulty: ["breathing difficulty", "shortness of breath", "breathlessness", "trouble breathing"],
  chest_pain: ["chest pain", "chest discomfort"],
  chest_tightness: ["chest tightness"],
  wheezing: ["wheezing"],
  nausea: ["nausea", "feeling sick"],
  vomiting: ["vomiting", "throwing up"],
  diarrhea: ["diarrhea", "loose motions"],
  stomach_pain: ["stomach pain", "abdominal pain", "belly pain"],
  stomach_cramps: ["stomach cramps", "cramps"],
  stomach_burning: ["stomach burning", "burning stomach"],
  bloating: ["bloating", "bloat"],
  rash: ["rash", "skin rash"],
  itching: ["itching", "itchy"],
  watery_eyes: ["watery eyes"],
  light_sensitivity: ["light sensitivity", "sensitivity to light", "photophobia"],
  loss_of_smell: ["loss of smell", "can not smell", "cant smell"],
  thirst: ["thirst", "thirsty"],
  frequent_urination: ["frequent urination", "urinating often"],
  blurred_vision: ["blurred vision", "blurry vision"],
  sweating: ["sweating", "sweats"],
  weakness: ["weakness", "weak"],
};

const allAliases = new Map<string, string[]>();

const registerAlias = (canonical: string, aliases: string[]) => {
  const existing = allAliases.get(canonical) ?? [];
  allAliases.set(canonical, [...new Set([...existing, ...aliases.map(normalizeText)])]);
};

Object.entries(symptomAliases).forEach(([canonical, aliases]) => registerAlias(canonical, aliases));

const canonicalSymptomFromKey = (key: string) => {
  const normalized = normalizeText(key);

  if (normalized.includes("fever")) return "fever";
  if (normalized.includes("cough")) return "cough";
  if (normalized.includes("breathing") || normalized.includes("shortness of breath")) return "breathing_difficulty";
  if (normalized.includes("sore throat") || normalized.includes("throat")) return "sore_throat";
  if (normalized.includes("runny nose") || normalized.includes("nose")) return "runny_nose";
  if (normalized.includes("headache")) return "headache";
  if (normalized.includes("joint pain")) return "joint_pain";
  if (normalized.includes("body pain") || normalized.includes("body ache")) return "body_pain";
  if (normalized.includes("chest pain")) return "chest_pain";
  if (normalized.includes("rash")) return "rash";
  if (normalized.includes("itch")) return "itching";
  if (normalized.includes("vomit")) return "vomiting";
  if (normalized.includes("diarrhea")) return "diarrhea";
  if (normalized.includes("nausea")) return "nausea";
  if (normalized.includes("stomach cramps")) return "stomach_cramps";
  if (normalized.includes("stomach pain")) return "stomach_pain";
  if (normalized.includes("sweat")) return "sweating";
  if (normalized.includes("thirst")) return "thirst";
  if (normalized.includes("urination")) return "frequent_urination";
  if (normalized.includes("blurred vision")) return "blurred_vision";
  if (normalized.includes("smell")) return "loss_of_smell";
  return normalized.replace(/\s+/g, "_");
};

const FOLLOW_UP_QUESTION_TRANSLATIONS: Record<string, Record<SupportedLanguage, string>> = {
  chest_pain: {
    en: "Do you have chest pain?",
    hi: "क्या आपको सीने में दर्द है?",
    ta: "உங்களுக்கு மார்பில் வலி உள்ளதா?",
    te: "మీకు ఛాతి నొప్పి ఉందా?",
    bn: "আপনার কি বুকে ব্যথা আছে?",
    mr: "तुम्हाला छातीत दुखतंय का?",
    kn: "ನಿಮಗೆ ಎದೆ ನೋವಿದೆಯೇ?",
    es: "¿Tiene dolor en el pecho?",
    fr: "Avez-vous une douleur thoracique ?",
  },
  breathing_difficulty: {
    en: "Do you have breathing difficulty?",
    hi: "क्या आपको सांस लेने में दिक्कत है?",
    ta: "உங்களுக்கு மூச்சு விடுவதில் சிரமமா?",
    te: "మీకు శ్వాస తీసుకోవడంలో ఇబ్బంది ఉందా?",
    bn: "আপনার কি শ্বাস নিতে কষ্ট হচ্ছে?",
    mr: "तुला श्वास घेण्यात त्रास होतोय का?",
    kn: "ನಿಮಗೆ ಉಸಿರಾಡಲು ತೊಂದರೆಯಾಗುತ್ತಿದೆಯೇ?",
    es: "¿Tiene dificultad para respirar?",
    fr: "Avez-vous des difficultés à respirer ?",
  },
  mucus: {
    en: "Do you have mucus while coughing?",
    hi: "क्या खाँसी के साथ बलगम आता है?",
    ta: "இருமும்போது சளி வருகிறது吗?",
    te: "దగ్గుతోపాటు కఫం వస్తుందా?",
    bn: "কাশির সময় কি কফ ওঠে?",
    mr: "खोकताना कफ येतो का?",
    kn: "ಕೆಮ್ಮುವಾಗ ಕಫ ಬರುತ್ತದೆಯೇ?",
    es: "¿Tiene mucosidad al toser?",
    fr: "Avez-vous des mucosités quand vous toussez ?",
  },
  loss_of_smell: {
    en: "Did you lose your sense of smell?",
    hi: "क्या आपकी सूंघने की क्षमता कम हो गई है?",
    ta: "உங்கள் மணமுணர்வு குறைந்ததா?",
    te: "మీకు వాసన గుర్తించే సామర్థ్యం తగ్గిందా?",
    bn: "আপনার কি গন্ধ পাওয়ার ক্ষমতা কমে গেছে?",
    mr: "तुमची वास घेण्याची क्षमता कमी झाली आहे का?",
    kn: "ನಿಮ್ಮ ವಾಸನೆ ಗುರುತಿಸುವ ಶಕ್ತಿ ಕಡಿಮೆಯಾಯಿತೇ?",
    es: "¿Perdió el sentido del olfato?",
    fr: "Avez-vous perdu votre odorat ?",
  },
  rash: {
    en: "Do you have skin rash?",
    hi: "क्या आपको त्वचा पर दाने हैं?",
    ta: "உங்கள் தோலில் அரிப்பு/பரு உள்ளதா?",
    te: "మీకు చర్మంపై దద్దుర్లు ఉన్నాయా?",
    bn: "আপনার কি ত্বকে র‍্যাশ হয়েছে?",
    mr: "तुमच्या त्वचेवर पुरळ आले आहेत का?",
    kn: "ನಿಮ್ಮ ಚರ್ಮದ ಮೇಲೆ ಉರಿ/ದದ್ದು ಇದೆಯೇ?",
    es: "¿Tiene sarpullido en la piel?",
    fr: "Avez-vous une éruption cutanée ?",
  },
  joint_pain: {
    en: "Are you experiencing severe joint pain?",
    hi: "क्या आपको जोड़ों में तेज दर्द है?",
    ta: "உங்களுக்கு கடுமையான மூட்டு வலி இருக்கிறதா?",
    te: "మీకు తీవ్రమైన కీళ్ల నొప్పి ఉందా?",
    bn: "আপনার কি তীব্র জয়েন্টে ব্যথা হচ্ছে?",
    mr: "तुम्हाला सांध्यांमध्ये तीव्र वेदना होत आहेत का?",
    kn: "ನಿಮಗೆ ತೀವ್ರ ಸಂಧಿ ನೋವು ಆಗುತ್ತಿದೆಯೇ?",
    es: "¿Tiene dolor fuerte en las articulaciones?",
    fr: "Ressentez-vous une douleur articulaire intense ?",
  },
  light_sensitivity: {
    en: "Are you sensitive to bright light?",
    hi: "क्या आपको तेज़ रोशनी से परेशानी होती है?",
    ta: "உங்களுக்கு பிரகாசமான ஒளியால் தொந்தரவு ஆகிறதா?",
    te: "మీకు ప్రకాశవంతమైన కాంతి ఇబ్బంది కలిగిస్తుందా?",
    bn: "উজ্জ্বল আলোতে কি আপনার সমস্যা হয়?",
    mr: "तुम्हाला तेज प्रकाशामुळे त्रास होतो का?",
    kn: "ತೀವ್ರ ಬೆಳಕಿನಿಂದ ನಿಮಗೆ ತೊಂದರೆಯಾಗುತ್ತದೆಯೇ?",
    es: "¿Le molesta la luz intensa?",
    fr: "La lumière vive vous gêne-t-elle ?",
  },
  stomach_cramps: {
    en: "Do you have stomach cramps?",
    hi: "क्या आपको पेट में ऐंठन है?",
    ta: "உங்களுக்கு வயிற்றில் பிடிப்பு உள்ளதா?",
    te: "మీకు కడుపు మెలికలు ఉన్నాయా?",
    bn: "আপনার কি পেট মোচড়াচ্ছে?",
    mr: "तुमच्या पोटात कळ येते का?",
    kn: "ನಿಮಗೆ ಹೊಟ್ಟೆ ಕ್ರ್ಯಾಂಪ್ ಆಗುತ್ತಿದೆಯೇ?",
    es: "¿Tiene cólicos estomacales?",
    fr: "Avez-vous des crampes d'estomac ?",
  },
};

const GENERIC_SYMPTOM_FOLLOW_UP_QUESTIONS: Record<string, string> = {
  fever: "Do you have fever?",
  chills: "Do you have chills?",
  cough: "Do you have cough?",
  mucus: "Do you have mucus while coughing?",
  fatigue: "Are you feeling fatigued?",
  headache: "Do you have headache?",
  body_pain: "Do you have body pain?",
  joint_pain: "Do you have joint pain?",
  sore_throat: "Do you have sore throat?",
  runny_nose: "Do you have runny nose?",
  sneezing: "Are you sneezing?",
  breathing_difficulty: "Do you have breathing difficulty?",
  chest_pain: "Do you have chest pain?",
  chest_tightness: "Do you have chest tightness?",
  wheezing: "Are you wheezing?",
  nausea: "Do you have nausea?",
  vomiting: "Are you vomiting?",
  diarrhea: "Do you have diarrhea?",
  stomach_pain: "Do you have stomach pain?",
  stomach_cramps: "Do you have stomach cramps?",
  stomach_burning: "Do you feel burning in the stomach?",
  bloating: "Do you feel bloated?",
  rash: "Do you have skin rash?",
  itching: "Are you experiencing itching?",
  watery_eyes: "Do you have watery eyes?",
  light_sensitivity: "Are you sensitive to bright light?",
  loss_of_smell: "Did you lose your sense of smell?",
  thirst: "Are you feeling excessive thirst?",
  frequent_urination: "Are you urinating frequently?",
  blurred_vision: "Do you have blurred vision?",
  sweating: "Are you sweating a lot?",
  weakness: "Are you feeling weak?",
};

const FOLLOW_UP_LOOKUP = new Map<string, string>();

Object.entries(FOLLOW_UP_QUESTION_TRANSLATIONS).forEach(([symptom, translations]) => {
  Object.values(translations).forEach((question) => {
    FOLLOW_UP_LOOKUP.set(normalizeText(question), symptom);
  });
});

const translateFollowUpQuestion = (question: string, language: SupportedLanguage) => {
  const normalizedQuestion = normalizeText(question);
  const symptomKey = FOLLOW_UP_LOOKUP.get(normalizedQuestion);
  if (!symptomKey) return question;

  return FOLLOW_UP_QUESTION_TRANSLATIONS[symptomKey]?.[language] ?? FOLLOW_UP_QUESTION_TRANSLATIONS[symptomKey]?.en ?? question;
};

const findFollowUpSymptomKey = (text: string) => {
  const normalizedText = normalizeText(text);

  for (const [symptomKey, question] of Object.entries(GENERIC_SYMPTOM_FOLLOW_UP_QUESTIONS)) {
    if (normalizedText.includes(normalizeText(question))) {
      return symptomKey;
    }
  }

  for (const [symptomKey, translations] of Object.entries(FOLLOW_UP_QUESTION_TRANSLATIONS)) {
    if (Object.values(translations).some((question) => normalizedText.includes(normalizeText(question)))) {
      return symptomKey;
    }
  }

  return undefined;
};

const inferSymptomsFromQuestion = (question: string) => {
  const normalizedQuestion = normalizeText(question);
  const inferred = new Set<string>();

  const matchedFollowUpSymptom = findFollowUpSymptomKey(normalizedQuestion);
  if (matchedFollowUpSymptom) {
    inferred.add(matchedFollowUpSymptom);
  }

  Object.entries(symptomAliases).forEach(([canonical, aliases]) => {
    const normalizedCanonical = normalizeText(canonical);
    if (normalizedQuestion.includes(normalizedCanonical) || aliases.some((alias) => normalizedQuestion.includes(normalizeText(alias)))) {
      inferred.add(canonical);
    }
  });

  return [...inferred];
};

const getPrimarySymptomKey = (profile: DiseaseProfile) => {
  const weightedSymptoms = Object.entries(profile.symptoms).sort((a, b) => b[1] - a[1]);
  const topSymptom = weightedSymptoms[0]?.[0] ?? profile.csvSymptoms[0];
  return topSymptom ? canonicalSymptomFromKey(topSymptom) : undefined;
};

const getQuestionForSymptomKey = (symptomKey: string, profile?: DiseaseProfile) => {
  const canonical = canonicalSymptomFromKey(symptomKey);

  if (profile) {
    const profileQuestion = profile.followUpQuestions.find((question) => findFollowUpSymptomKey(question) === canonical);
    if (profileQuestion) return profileQuestion;
  }

  const ruleQuestion = TRAINED_MODEL.question_rules.find((rule) => findFollowUpSymptomKey(rule.ask) === canonical)?.ask;
  if (ruleQuestion) return ruleQuestion;

  return GENERIC_SYMPTOM_FOLLOW_UP_QUESTIONS[canonical] ?? FOLLOW_UP_QUESTION_TRANSLATIONS[canonical]?.en;
};

const affirmativeTokens = new Set([
  // English
  "yes",
  "yeah",
  "yep",
  "y",
  "sure",
  "ok",
  "okay",
  "correct",
  "right",
  // Hindi / transliterations
  "haan",
  "haanji",
  "ha",
  "हाँ",
  "हाँजी",
  // Spanish / French / other
  "si",
  "sí",
  "oui",
  // Bengali
  "হ্যাঁ",
  // Tamil / Telugu (transliterations)
  "ஆமாம்",
]);

const negativeTokens = new Set([
  "no",
  "nope",
  "nah",
  "n",
  "not",
  "not really",
  "false",
  // Hindi
  "nahin",
  "nahi",
  "नहीं",
  // Spanish / French
  "no",
  "non",
  // Bengali
  "না",
]);

const dontKnowPhrases = new Set([
  "i dont know",
  "idk",
  "dont know",
  "not sure",
  "i am not sure",
  "im not sure",
  "i'm not sure",
]);

const tokenMatch = (text: string, tokens: Set<string>) => {
  const normalized = normalizeText(text);
  const words = normalized.split(/\s+/).filter(Boolean);
  for (const w of words) {
    if (tokens.has(w)) return true;
  }
  // also check whole string for short answers like 'yes' or 'si'
  if (tokens.has(normalized)) return true;
  return false;
};

const isAffirmativeResponse = (text: string) => tokenMatch(text, affirmativeTokens);
const isNegativeResponse = (text: string) => tokenMatch(text, negativeTokens);

const buildDiseaseProfiles = (): DiseaseProfile[] => {
  const profiles = new Map<string, DiseaseProfile>();

  TRAINED_MODEL.diseases.forEach((disease) => {
    profiles.set(normalizeText(disease.disease), {
      disease: disease.disease,
      category: disease.category,
      severity: (disease.severity.toLowerCase() === "high" ? "high" : disease.severity.toLowerCase() === "moderate" ? "moderate" : "low"),
      certaintyFactor: disease.certainty_factor,
      symptoms: disease.symptoms,
      followUpQuestions: disease.follow_up_questions,
      csvSymptoms: disease.csv_symptoms ?? [],
    });
  });

  return [...profiles.values()];
};

const DISEASE_PROFILES = buildDiseaseProfiles();

const extractMatchedSymptoms = (text: string) => {
  const normalized = normalizeText(text);
  const matched = new Set<string>();

  allAliases.forEach((aliases, canonical) => {
    if (aliases.some((alias) => normalized.includes(alias))) {
      matched.add(canonical);
    }
  });

  return [...matched];
};

const expandSymptomFamilies = (symptoms: string[]) => {
  const expanded = new Set(symptoms);

  symptoms.forEach((symptom) => {
    if (symptom.includes("fever")) expanded.add("fever");
    if (symptom.includes("cough")) expanded.add("cough");
    if (symptom.includes("breathing") || symptom.includes("shortness_of_breath")) expanded.add("breathing_difficulty");
    if (symptom.includes("body_pain") || symptom.includes("joint_pain") || symptom.includes("chest_pain") || symptom.includes("headache")) expanded.add("pain");
    if (symptom.includes("vomiting") || symptom.includes("diarrhea") || symptom.includes("stomach")) expanded.add("digestive");
    if (symptom.includes("rash") || symptom.includes("itching") || symptom.includes("watery_eyes") || symptom.includes("sneezing")) expanded.add("allergy");
  });

  return [...expanded];
};

const scoreDisease = (
  profile: DiseaseProfile,
  matchedSymptoms: string[],
  normalizedText: string,
  deniedSymptoms: string[] = [],
) => {
  const symptomPool = new Set([...
    matchedSymptoms,
    ...expandSymptomFamilies(matchedSymptoms),
  ]);
  const deniedPool = new Set([...deniedSymptoms, ...expandSymptomFamilies(deniedSymptoms)]);

  let score = profile.certaintyFactor * 15;
  const matched: string[] = [];
  const missing: string[] = [];
  const rankedSymptoms = Object.entries(profile.symptoms).sort((a, b) => b[1] - a[1]);
  const topSymptoms = new Set(rankedSymptoms.slice(0, 3).map(([symptom]) => canonicalSymptomFromKey(symptom)));
  let deniedWeight = 0;
  let deniedTopHit = false;

  Object.entries(profile.symptoms).forEach(([symptom, weight]) => {
    const canonical = canonicalSymptomFromKey(symptom);
    if (symptomPool.has(canonical) || symptomPool.has(symptom)) {
      score += weight * 25;
      matched.push(symptom);
    } else if (deniedPool.has(canonical) || deniedPool.has(symptom)) {
      deniedWeight += weight;
      if (topSymptoms.has(canonical) || topSymptoms.has(symptom)) {
        deniedTopHit = true;
      }
    } else {
      missing.push(symptom);
    }
  });

  if (deniedTopHit) {
    score *= 0.6;
  } else if (deniedWeight > 0) {
    score *= 0.82;
  }

  profile.csvSymptoms.forEach((symptom) => {
    const canonical = canonicalSymptomFromKey(symptom);
    if (symptomPool.has(canonical) || symptomPool.has(symptom)) {
      score += 6;
      if (!matched.includes(symptom)) matched.push(symptom);
    }
  });

  if (normalizedText.includes(normalizeText(profile.disease))) {
    score += 18;
  }

  return {
    score,
    matched,
    missing,
  };
};

const severityToConditionLevel = (severity: DiseaseProfile["severity"], confidence: number): CheckupResult["conditionLevel"] => {
  if (severity === "high" || confidence >= 80) return "severe";
  if (severity === "moderate" || confidence >= 55) return "moderate";
  return "mild";
};

const formatSymptomList = (items: string[], emptyLabel: string) => {
  if (items.length === 0) return emptyLabel;
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;
};

const buildPredictionExplanation = (profile: DiseaseProfile, matched: string[], missing: string[], score: number) => {
  const matchedLabel = formatSymptomList(matched.slice(0, 3), "no direct symptom matches");
  const missingLabel = missing.length > 0 ? formatSymptomList(missing.slice(0, 2), "") : "";
  const severityLabel = profile.severity === "high" ? "high-risk profile" : profile.severity === "moderate" ? "moderate-risk profile" : "lower-risk profile";
  const certaintyLabel = profile.certaintyFactor >= 0.8 ? "strong knowledge-base support" : profile.certaintyFactor >= 0.6 ? "moderate knowledge-base support" : "lighter knowledge-base support";

  const missingPart = missingLabel ? ` Missing weaker matches: ${missingLabel}.` : "";
  return `Matched ${matchedLabel}. ${profile.disease} has a ${severityLabel} with ${certaintyLabel}, giving it a score of ${Math.round(score)}.${missingPart}`;
};

const buildDiseaseFollowUpQuestion = (profile: DiseaseProfile, matchedSymptoms: string[], deniedSymptoms: Set<string> = new Set()) => {
  const matchedPool = new Set([...matchedSymptoms, ...expandSymptomFamilies(matchedSymptoms)]);

  // Prefer knowledge-base question rules that are directly triggered by the
  // symptoms already entered by the user.
  for (const rule of TRAINED_MODEL.question_rules) {
    const ruleMatched = rule.if_symptoms.every((symptom) => {
      const canonical = canonicalSymptomFromKey(symptom);
      return matchedPool.has(canonical) || matchedPool.has(symptom);
    });

    const ruleSymptomKey = findFollowUpSymptomKey(rule.ask);
    if (ruleMatched && (!ruleSymptomKey || !deniedSymptoms.has(ruleSymptomKey))) {
      return rule.ask;
    }
  }

  // Then ask about the strongest missing symptom from the disease profile.
  const orderedSymptoms = Object.entries(profile.symptoms).sort((a, b) => b[1] - a[1]);
  for (const [symptom] of orderedSymptoms) {
    const canonical = canonicalSymptomFromKey(symptom);
    if (matchedPool.has(canonical) || matchedPool.has(symptom) || deniedSymptoms.has(canonical)) {
      continue;
    }

    const question = getQuestionForSymptomKey(canonical, profile);
    if (question) return question;
  }

  // Fallback to any remaining profile-specific question, but still avoid
  // repeating a denied symptom.
  for (const question of profile.followUpQuestions) {
    const symptomKey = findFollowUpSymptomKey(question);
    if (symptomKey && deniedSymptoms.has(symptomKey)) {
      continue;
    }
    if (symptomKey) {
      const canonical = canonicalSymptomFromKey(symptomKey);
      if (!matchedPool.has(canonical) && !matchedPool.has(symptomKey)) {
        return question;
      }
    }
  }

  const topSymptomKey = getPrimarySymptomKey(profile);
  return topSymptomKey ? getQuestionForSymptomKey(topSymptomKey, profile) : undefined;
};

const buildRankedPredictions = (scored: Array<RankedDisease>): DiseasePrediction[] =>
  scored.slice(0, 3).map((item) => ({
    diseaseName: item.profile.disease,
    score: Math.round(item.score),
    explanation: item.explanation,
    matchedSymptoms: item.matched,
    missingSymptoms: item.missing,
    followUpQuestion: item.followUpQuestion,
    symptoms: item.profile.csvSymptoms ?? Object.keys(item.profile.symptoms),
  }));

const buildRankedPredictionsFromXgboost = (predictions: XgboostPrediction[], matchedSymptoms: string[]): DiseasePrediction[] =>
  predictions.slice(0, 3).map((prediction) => {
    const profile = DISEASE_PROFILES.find((item) => normalizeText(item.disease) === normalizeText(prediction.diseaseName)) ?? DISEASE_PROFILES[0];
    const matched = matchedSymptoms.filter((symptom) => profile.csvSymptoms.includes(symptom) || Object.keys(profile.symptoms).includes(symptom));
    const missing = (profile.csvSymptoms.length > 0 ? profile.csvSymptoms : Object.keys(profile.symptoms)).filter(
      (symptom) => !matchedSymptoms.includes(symptom),
    );

    return {
      diseaseName: prediction.diseaseName,
      score: Math.round(prediction.score),
      explanation: prediction.explanation ?? buildPredictionExplanation(profile, matched, missing, prediction.score),
      matchedSymptoms: matched,
      missingSymptoms: missing,
      followUpQuestion: buildDiseaseFollowUpQuestion(profile, matchedSymptoms),
      symptoms: prediction.symptoms.length > 0 ? prediction.symptoms : profile.csvSymptoms,
    };
  });

const buildSafetyTips = (profile: DiseaseProfile, severity: CheckupResult["conditionLevel"]) => {
  const category = normalizeText(profile.category);

  if (category.includes("respiratory")) return diseaseTipLibrary.respiratory;
  if (category.includes("infectious")) return diseaseTipLibrary.infectious;
  if (category.includes("digestive")) return diseaseTipLibrary.digestive;
  if (category.includes("chronic")) return diseaseTipLibrary.chronic;

  const diseaseName = normalizeText(profile.disease);
  if (diseaseName.includes("food poisoning") || diseaseName.includes("gastritis") || diseaseName.includes("typhoid")) return diseaseTipLibrary.digestive;
  if (diseaseName.includes("diabetes") || diseaseName.includes("hypertension")) return diseaseTipLibrary.chronic;
  if (severity === "severe") return diseaseTipLibrary.infectious;
  return diseaseTipLibrary.general;
};

const fetchXgboostPredictions = async (symptomText: string, deniedSymptoms: string[] = []): Promise<XgboostResponse | null> => {
  try {
    const response = await fetch("/api/diagnosis/xgboost", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ symptomText, deniedSymptoms }),
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as XgboostResponse;
  } catch {
    return null;
  }
};

const getFollowUpState = (messages: ChatMessage[]) => {
  // Track symptom keys for asked and denied follow-ups. Using symptom keys
  // avoids mismatches from translated or rephrased question text.
  const asked = new Set<string>();
  const denied = new Set<string>();
  let pendingQuestionKey: string | undefined;

  messages.forEach((message) => {
    if (message.role === "assistant") {
      const matchedSymptomKey = findFollowUpSymptomKey(message.content);
      if (matchedSymptomKey) {
        asked.add(matchedSymptomKey);
        pendingQuestionKey = matchedSymptomKey;
        return;
      }

      const normalized = normalizeText(message.content);
      TRAINED_MODEL.question_rules.forEach((rule) => {
        if (normalized.includes(normalizeText(rule.ask))) {
          const ruleKey = findFollowUpSymptomKey(rule.ask);
          if (ruleKey) asked.add(ruleKey);
          pendingQuestionKey = ruleKey ?? pendingQuestionKey;
        }
      });

      DISEASE_PROFILES.forEach((profile) => {
        profile.followUpQuestions.forEach((question) => {
          if (normalized.includes(normalizeText(question))) {
            const qKey = findFollowUpSymptomKey(question);
            if (qKey) asked.add(qKey);
            pendingQuestionKey = qKey ?? pendingQuestionKey;
          }
        });
      });
      return;
    }

    if (message.role === "user" && pendingQuestionKey) {
      const userText = message.sourceContent ?? message.content;
      // Any response to a pending follow-up retires that question for the
      // rest of the current diagnosis thread.
      asked.add(pendingQuestionKey);
      if (isNegativeResponse(userText)) {
        denied.add(pendingQuestionKey);
      }
      pendingQuestionKey = undefined;
    }
  });

  return { asked, denied };
};

const chooseFollowUpQuestion = (
  profile: DiseaseProfile,
  matchedSymptoms: string[],
  askedQuestions: Set<string>,
  deniedSymptoms: Set<string>,
) => {
  const nextQuestion = buildDiseaseFollowUpQuestion(profile, matchedSymptoms, deniedSymptoms);
  if (!nextQuestion) {
    return undefined;
  }

  const nextSymptomKey = findFollowUpSymptomKey(nextQuestion);
  if (nextSymptomKey && (askedQuestions.has(nextSymptomKey) || deniedSymptoms.has(nextSymptomKey))) {
    const remainingSymptoms = new Set([...matchedSymptoms, ...askedQuestions, ...deniedSymptoms]);
    const orderedSymptoms = Object.entries(profile.symptoms).sort((a, b) => b[1] - a[1]);

    for (const [symptom] of orderedSymptoms) {
      const canonical = canonicalSymptomFromKey(symptom);
      if (remainingSymptoms.has(canonical) || remainingSymptoms.has(symptom)) continue;
      const question = getQuestionForSymptomKey(canonical, profile);
      if (question) return question;
    }
  }

  // If the computed next question refers to a symptom we've already asked
  // about or the user denied, and we couldn't find an alternative above,
  // do not return the same question again (avoid infinite repeats).
  if (nextSymptomKey && (askedQuestions.has(nextSymptomKey) || deniedSymptoms.has(nextSymptomKey))) {
    return undefined;
  }

  return nextQuestion;
};

const inferFollowUpSymptoms = (messages: ChatMessage[]) => {
  const latestUserMessage = [...messages].reverse().find((message) => message.role === "user");
  if (!latestUserMessage || !isAffirmativeResponse(latestUserMessage.sourceContent ?? latestUserMessage.content)) {
    return [];
  }

  const latestAssistantMessage = [...messages].reverse().find((message) => message.role === "assistant");
  if (!latestAssistantMessage) {
    return [];
  }

  return inferSymptomsFromQuestion(latestAssistantMessage.content);
};

const getFollowUpEvidence = (messages: ChatMessage[]) => {
  const confirmed = new Set<string>();
  const denied = new Set<string>();
  const history: { question: string; answer: string }[] = [];
  let pendingQuestionKey: string | undefined;
  let pendingQuestionText: string | undefined;

  messages.forEach((message) => {
    if (message.role === "assistant") {
      const matchedSymptomKey = findFollowUpSymptomKey(message.content);
      if (matchedSymptomKey) {
        pendingQuestionKey = matchedSymptomKey;
        pendingQuestionText = message.content;
      }
      return;
    }

    if (message.role === "user" && pendingQuestionKey) {
      const userText = message.sourceContent ?? message.content;
      history.push({ question: pendingQuestionText ?? "", answer: userText });
      if (isAffirmativeResponse(userText)) {
        confirmed.add(pendingQuestionKey);
      } else if (isNegativeResponse(userText)) {
        denied.add(pendingQuestionKey);
      }
      pendingQuestionKey = undefined;
      pendingQuestionText = undefined;
    }
  });

  return {
    confirmed: [...confirmed],
    denied: [...denied],
    history,
  };
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const selectBestDisease = (text: string, messages: ChatMessage[], additionalDeniedSymptoms: string[]) => {
  const normalizedText = normalizeText(text);
  const matchedSymptoms = [...new Set([...extractMatchedSymptoms(text), ...inferFollowUpSymptoms(messages)])];
  const { asked: askedQuestions, denied: deniedFromThread } = getFollowUpState(messages);
  const deniedSymptoms = [...new Set([...deniedFromThread, ...additionalDeniedSymptoms])];
  const deniedSymptomSet = new Set(deniedSymptoms);

  const scored: RankedDisease[] = DISEASE_PROFILES.map((profile) => {
    const result = scoreDisease(profile, matchedSymptoms, normalizedText, deniedSymptoms);
    return {
      profile,
      ...result,
      explanation: buildPredictionExplanation(profile, result.matched, result.missing, result.score),
      followUpQuestion: buildDiseaseFollowUpQuestion(profile, matchedSymptoms),
    };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0] ?? scored[0];
  const runnerUp = scored[1];
  const confidence = clamp(Math.round(best?.score ?? 0), 20, 98);
  const diseaseProfile = best?.profile ?? DISEASE_PROFILES[0];
  const followUpQuestion = chooseFollowUpQuestion(diseaseProfile, matchedSymptoms, askedQuestions, deniedSymptomSet);
  const conditionLevel = severityToConditionLevel(diseaseProfile.severity, confidence);
  const healthScore = clamp(Math.round(100 - confidence * 0.55 - (conditionLevel === "severe" ? 10 : conditionLevel === "moderate" ? 4 : -3)), 10, 98);
  const safetyTips = buildSafetyTips(diseaseProfile, conditionLevel);
  // Ask a follow-up whenever there is a valid follow-up question available
  // (denials/asked tracking is handled in chooseFollowUpQuestion).
  const shouldAskFollowUp = Boolean(followUpQuestion);
  const topPredictions = buildRankedPredictions(scored);

  return {
    diseaseProfile,
    confidence,
    // Always expose the chosen follow-up question if one exists. The
    // caller (analyzeConversation) will use this to prompt the user.
    followUpQuestion: followUpQuestion ?? undefined,
    conditionLevel,
    healthScore,
    matchedSymptoms,
    safetyTips,
    shouldAskFollowUp,
    topPredictions,
  };
};

const LANGUAGE_PREFIX: Record<string, { needMore: string; likely: string; confidence: string; startCheckup: string }> = {
  en: { needMore: "I need one more detail:", likely: "Most likely condition:", confidence: "confidence", startCheckup: "Start the check-up for a detailed report." },
  hi: { needMore: "मुझे एक और जानकारी चाहिए:", likely: "सबसे संभावित स्थिति:", confidence: "विश्वास", startCheckup: "विस्तृत रिपोर्ट के लिए चेक-अप शुरू करें।" },
  ta: { needMore: "எனக்கு மேலும் ஒரு தகவல் தேவை:", likely: "அதிகமாக சாத்தியமான நிலை:", confidence: "நம்பிக்கை", startCheckup: "விவரமான அறிக்கைக்கு சோதனையை தொடங்குங்கள்." },
  te: { needMore: "నాకు ఇంకొక వివరము అవసరం:", likely: "అత్యంత సాధ్యమైన పరిస్థితి:", confidence: "నమ్మకం", startCheckup: "వివరణాత్మక నివేదిక కోసం చెక్-అప్ ప్రారంభించండి." },
  bn: { needMore: "আমার আরেকটি তথ্য দরকার:", likely: "সবচেয়ে সম্ভাব্য অবস্থা:", confidence: "আত্মবিশ্বাস", startCheckup: "বিস্তারিত রিপোর্টের জন্য চেক-আপ শুরু করুন।" },
  mr: { needMore: "मला आणखी एक तपशील हवा आहे:", likely: "सर्वात संभाव्य स्थिती:", confidence: "विश्वास", startCheckup: "तपशीलवार अहवालासाठी चेक-अप सुरू करा." },
  kn: { needMore: "ನನಗೆ ಇನ್ನೊಂದು ಮಾಹಿತಿ ಬೇಕು:", likely: "ಬಹುಶಃ ಸಾಧ್ಯವಾದ ಸ್ಥಿತಿ:", confidence: "ಆತ್ಮವಿಶ್ವಾಸ", startCheckup: "ವಿವರವಾದ ವರದಿಗಾಗಿ ಚೆಕ್-ಅಪ್ ಪ್ರಾರಂಭಿಸಿ." },
  es: { needMore: "Necesito un detalle más:", likely: "Condición más probable:", confidence: "confianza", startCheckup: "Inicia el chequeo para ver un informe detallado." },
  fr: { needMore: "J'ai besoin d'un détail de plus :", likely: "Condition la plus probable :", confidence: "confiance", startCheckup: "Commencez le bilan pour un rapport détaillé." },
};

const getLanguagePrefix = (language: string) => LANGUAGE_PREFIX[language] ?? LANGUAGE_PREFIX.en;

export const analyzeConversation = async (messages: ChatMessage[], language: string) => {
  const userText = messages
    .filter((message) => message.role === "user")
    .map((message) => message.sourceContent ?? message.content)
    .join(" ");

  const followUpEvidence = getFollowUpEvidence(messages);
  const matchedSymptoms = [...new Set([...extractMatchedSymptoms(userText), ...followUpEvidence.confirmed, ...inferFollowUpSymptoms(messages)])];
  const askedState = getFollowUpState(messages);
  const xgboost = await fetchXgboostPredictions([userText, ...matchedSymptoms].join(" "), followUpEvidence.denied);
  const selection = xgboost?.predictions?.length
    ? (() => {
        const bestPrediction = xgboost.predictions[0];
        const diseaseProfile = DISEASE_PROFILES.find((profile) => normalizeText(profile.disease) === normalizeText(bestPrediction.diseaseName)) ?? DISEASE_PROFILES[0];
        const followUpQuestion = chooseFollowUpQuestion(diseaseProfile, matchedSymptoms, askedState.asked, askedState.denied);
        const conditionLevel = severityToConditionLevel(diseaseProfile.severity, clamp(Math.round(bestPrediction.score), 20, 98));
        const healthScore = clamp(Math.round(100 - bestPrediction.score * 0.55 - (conditionLevel === "severe" ? 10 : conditionLevel === "moderate" ? 4 : -3)), 10, 98);
        return {
          diseaseProfile,
          confidence: clamp(Math.round(bestPrediction.score), 20, 98),
          followUpQuestion: followUpQuestion ?? undefined,
          conditionLevel,
          healthScore,
          matchedSymptoms,
          safetyTips: buildSafetyTips(diseaseProfile, conditionLevel),
          shouldAskFollowUp: Boolean(followUpQuestion),
          topPredictions: buildRankedPredictionsFromXgboost(xgboost.predictions, matchedSymptoms),
        };
      })()
    : selectBestDisease(userText, messages, followUpEvidence.denied);
  const prefix = getLanguagePrefix(language);
  const followUpQuestion = selection.followUpQuestion ? translateFollowUpQuestion(selection.followUpQuestion, language as SupportedLanguage) : undefined;

  const assistantReply = followUpQuestion
    ? `${prefix.needMore} ${followUpQuestion}`
    : (() => {
        const primary = `${prefix.likely} ${selection.diseaseProfile.disease} (${selection.confidence}% ${prefix.confidence}). ${prefix.startCheckup}`;
        const contactDoctorLine = "For more information, you can contact a doctor.";
        // Append top-3 predictions with scores and CSV symptoms for user verification
        if (selection.topPredictions && selection.topPredictions.length > 0) {
          const list = selection.topPredictions
            .map(
              (p, idx) =>
                `#${idx + 1} ${p.diseaseName} — score: ${p.score}% — symptoms: ${p.symptoms?.join(", ") ?? "N/A"}\nWhy: ${p.explanation ?? "Matched the entered symptoms against the disease profile."}`,
            )
            .join("\n");
          const followUpList = followUpEvidence.history && followUpEvidence.history.length > 0
            ? `\nFollow-up Q&A:\n${followUpEvidence.history.map((h) => `Q: ${h.question}\nA: ${h.answer}`).join("\n")}`
            : "";
          return `${primary}\nTop 3 predictions:\n${list}${followUpList}\n${contactDoctorLine}`;
        }
        return `${primary}\n${contactDoctorLine}`;
      })();

  const checkupResult: CheckupResult = {
    healthScore: selection.healthScore,
    diseaseName: selection.diseaseProfile.disease,
    conditionLevel: selection.conditionLevel,
    similarityLevel: selection.confidence,
    safetyTips: selection.safetyTips,
    symptoms: selection.matchedSymptoms.length > 0 ? selection.matchedSymptoms : Object.keys(selection.diseaseProfile.symptoms),
    followUpQuestion,
    matchedSymptoms: selection.matchedSymptoms,
    topPredictions: selection.topPredictions,
    followUpHistory: followUpEvidence.history,
  };

  return {
    assistantReply,
    checkupResult,
    followUpQuestion,
    confidence: selection.confidence,
    shouldAskFollowUp: selection.shouldAskFollowUp,
  };
};

export const validateUserInput = (text: string) => {
  const trimmed = (text ?? "").trim();
  const normalized = normalizeText(trimmed);

  if (!trimmed) return { valid: false, reason: "Please enter your symptoms (e.g., fever, cough).", isGreeting: false };

  // Common useless/greeting inputs that should be rejected
  const greetings = new Set(["hi", "hello", "hey", "thanks", "thank you", "hii", "helo"]);
  if (greetings.has(normalized)) return { valid: false, reason: "", isGreeting: true };

  // If the input clearly matches known symptoms via alias matching, accept it
  const matched = extractMatchedSymptoms(text);
  if (matched.length > 0) return { valid: true, isGreeting: false };

  // Accept short direct answers to follow-up questions: yes/no/don't know
  if (isAffirmativeResponse(trimmed) || isNegativeResponse(trimmed)) return { valid: true, isGreeting: false };
  if ([...dontKnowPhrases].some((ph) => normalized.includes(ph))) return { valid: true, isGreeting: false };

  // Allow short descriptive inputs with at least two words (e.g. "severe headache")
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  if (wordCount >= 2) return { valid: true, isGreeting: false };

  // If single-word but looks like a symptom canonical key, accept
  const singleCanonical = canonicalSymptomFromKey(normalized);
  if (singleCanonical && allAliases.has(singleCanonical)) return { valid: true, isGreeting: false };

  return { valid: false, reason: "Please enter your symptoms (comma-separated) or press 'Start Diagnosis'.", isGreeting: false };
};
