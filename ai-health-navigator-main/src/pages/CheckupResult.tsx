import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { motion } from "framer-motion";
import { Activity, AlertTriangle, Shield, Download, UserCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import LoadingAnalysis from "@/components/LoadingAnalysis";
import type { CheckupResult, Report } from "@/store/appStore";
import { getConditionLabel, translate } from "@/lib/i18n";
import { analyzeConversation } from "@/lib/diagnosisEngine";

const RESULT_COPY = {
  en: {
    loading: "Analyzing your health data...",
    diseaseName: "Viral Fever with Upper Respiratory Infection",
    confidence: "confidence",
    symptoms: ["Fever", "Headache", "Body ache", "Fatigue"],
    safetyTips: [
      "Stay hydrated - drink at least 3 liters of water daily",
      "Take adequate rest for 3-5 days",
      "Monitor temperature every 4 hours",
      "Avoid cold food and beverages",
      "If fever persists beyond 3 days, seek immediate medical attention",
    ],
  },
  hi: {
    loading: "आपके स्वास्थ्य डेटा का विश्लेषण किया जा रहा है...",
    diseaseName: "ऊपरी श्वसन संक्रमण के साथ वायरल बुखार",
    confidence: "विश्वास",
    symptoms: ["बुखार", "सिरदर्द", "शरीर दर्द", "थकान"],
    safetyTips: [
      "पर्याप्त पानी पिएं - रोज़ कम से कम 3 लीटर",
      "3-5 दिन पर्याप्त आराम करें",
      "हर 4 घंटे में तापमान जांचें",
      "ठंडा खाना और पेय पदार्थों से बचें",
      "यदि बुखार 3 दिन से अधिक रहे, तुरंत चिकित्सा सहायता लें",
    ],
  },
  ta: {
    loading: "உங்கள் உடல்நலத் தரவை பகுப்பாய்வு செய்கிறோம்...",
    diseaseName: "மேல் சுவாசத் தொற்றுடன் கூடிய வைரஸ் காய்ச்சல்",
    confidence: "நம்பிக்கை",
    symptoms: ["காய்ச்சல்", "தலைவலி", "உடல் வலி", "சோர்வு"],
    safetyTips: [
      "நீரேற்றத்துடன் இருங்கள் - தினமும் குறைந்தது 3 லிட்டர் நீர் குடிக்கவும்",
      "3-5 நாட்கள் போதுமான ஓய்வு எடுக்கவும்",
      "ஒவ்வொரு 4 மணி நேரத்துக்கும் வெப்பநிலையை கண்காணிக்கவும்",
      "குளிர்ந்த உணவு மற்றும் பானங்களை தவிர்க்கவும்",
      "காய்ச்சல் 3 நாட்களுக்கு மேலாக நீடித்தால், உடனடியாக மருத்துவ உதவியை நாடுங்கள்",
    ],
  },
  te: {
    loading: "మీ ఆరోగ్య డేటాను విశ్లేషిస్తున్నాము...",
    diseaseName: "ఎగువ శ్వాసకోశ సంక్రమణతో కూడిన వైరల్ జ్వరం",
    confidence: "నమ్మకం",
    symptoms: ["జ్వరం", "తలనొప్పి", "శరీర నొప్పి", "అలసట"],
    safetyTips: [
      "తగినంత నీరు తాగండి - రోజుకు కనీసం 3 లీటర్లు",
      "3-5 రోజుల పాటు తగిన విశ్రాంతి తీసుకోండి",
      "ప్రతి 4 గంటలకు ఉష్ణోగ్రతను పరిశీలించండి",
      "చల్లని ఆహారం మరియు పానీయాలను నివారించండి",
      "జ్వరం 3 రోజులకంటే ఎక్కువ ఉంటే, వెంటనే వైద్య సహాయం పొందండి",
    ],
  },
  bn: {
    loading: "আপনার স্বাস্থ্য ডেটা বিশ্লেষণ করা হচ্ছে...",
    diseaseName: "উপরের শ্বাসনালীর সংক্রমণসহ ভাইরাল জ্বর",
    confidence: "আত্মবিশ্বাস",
    symptoms: ["জ্বর", "মাথাব্যথা", "শরীর ব্যথা", "ক্লান্তি"],
    safetyTips: [
      "পর্যাপ্ত পানি পান করুন - প্রতিদিন অন্তত 3 লিটার",
      "3-5 দিন পর্যাপ্ত বিশ্রাম নিন",
      "প্রতি 4 ঘণ্টায় তাপমাত্রা পর্যবেক্ষণ করুন",
      "ঠান্ডা খাবার ও পানীয় এড়িয়ে চলুন",
      "জ্বর 3 দিনের বেশি থাকলে দ্রুত চিকিৎসা সহায়তা নিন",
    ],
  },
  mr: {
    loading: "तुमचा आरोग्य डेटा विश्लेषित केला जात आहे...",
    diseaseName: "वरच्या श्वसन संसर्गासह व्हायरल ताप",
    confidence: "विश्वास",
    symptoms: ["ताप", "डोकेदुखी", "अंगदुखी", "थकवा"],
    safetyTips: [
      "पुरेसे पाणी प्या - दिवसाला किमान 3 लिटर",
      "3-5 दिवस पुरेसा आराम करा",
      "दर 4 तासांनी तापमान तपासा",
      "थंड पदार्थ आणि पेये टाळा",
      "ताप 3 दिवसांपेक्षा जास्त राहिल्यास त्वरित वैद्यकीय मदत घ्या",
    ],
  },
  kn: {
    loading: "ನಿಮ್ಮ ಆರೋಗ್ಯ ಡೇಟಾವನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    diseaseName: "ಮೇಲಿನ ಉಸಿರಾಟದ ಸೋಂಕಿನೊಂದಿಗೆ ವೈರಲ್ ಜ್ವರ",
    confidence: "ಆತ್ಮವಿಶ್ವಾಸ",
    symptoms: ["ಜ್ವರ", "ತಲೆನೋವು", "ದೇಹ ನೋವು", "ದಣಿವು"],
    safetyTips: [
      "ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ - ದಿನಕ್ಕೆ ಕನಿಷ್ಠ 3 ಲೀಟರ್",
      "3-5 ದಿನಗಳ ಕಾಲ ಸಾಕಷ್ಟು ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ",
      "ಪ್ರತಿ 4 ಗಂಟೆಗೆ ತಾಪಮಾನವನ್ನು ಪರಿಶೀಲಿಸಿ",
      "ತಂಪಾದ ಆಹಾರ ಮತ್ತು ಪಾನೀಯಗಳನ್ನು ತಪ್ಪಿಸಿ",
      "ಜ್ವರ 3 ದಿನಗಳಿಗೂ ಹೆಚ್ಚು ಇದ್ದರೆ, ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ",
    ],
  },
  es: {
    loading: "Analizando tus datos de salud...",
    diseaseName: "Fiebre viral con infección de vías respiratorias superiores",
    confidence: "confianza",
    symptoms: ["Fiebre", "Dolor de cabeza", "Dolor corporal", "Fatiga"],
    safetyTips: [
      "Mantente hidratado - bebe al menos 3 litros de agua al día",
      "Descansa adecuadamente durante 3-5 días",
      "Controla la temperatura cada 4 horas",
      "Evita comida y bebidas frías",
      "Si la fiebre persiste más de 3 días, busca atención médica inmediata",
    ],
  },
  fr: {
    loading: "Analyse de vos données de santé...",
    diseaseName: "Fièvre virale avec infection des voies respiratoires supérieures",
    confidence: "confiance",
    symptoms: ["Fièvre", "Mal de tête", "Douleurs corporelles", "Fatigue"],
    safetyTips: [
      "Restez hydraté - buvez au moins 3 litres d'eau par jour",
      "Reposez-vous suffisamment pendant 3 à 5 jours",
      "Surveillez la température toutes les 4 heures",
      "Évitez les aliments et boissons froids",
      "Si la fièvre persiste au-delà de 3 jours, consultez immédiatement un médecin",
    ],
  },
} as const;

const getResultCopy = (language: string) => RESULT_COPY[language as keyof typeof RESULT_COPY] ?? RESULT_COPY.en;

const MOCK_RESULT: CheckupResult = {
  healthScore: 68,
  diseaseName: "Viral Fever with Upper Respiratory Infection",
  conditionLevel: "moderate",
  similarityLevel: 82,
  safetyTips: [
    "Stay hydrated - drink at least 3 liters of water daily",
    "Take adequate rest for 3-5 days",
    "Monitor temperature every 4 hours",
    "Avoid cold food and beverages",
    "If fever persists beyond 3 days, seek immediate medical attention",
  ],
  symptoms: ["Fever", "Headache", "Body ache", "Fatigue"],
};

const levelColors = {
  mild: { bg: "bg-secondary/10", text: "text-secondary", border: "border-secondary/30" },
  moderate: { bg: "bg-accent/10", text: "text-accent-foreground", border: "border-accent/30" },
  severe: { bg: "bg-destructive/10", text: "text-destructive", border: "border-destructive/30" },
};

export default function CheckupResultPage() {
  const navigate = useNavigate();
  const { setCheckupResult, patientProfile, addPatientHistory, addDoctorReport, chatMessages, language } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<CheckupResult | null>(null);
  const resultCopy = useMemo(() => getResultCopy(language), [language]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void analyzeConversation(chatMessages, language).then((analysis) => {
        setResult(analysis.checkupResult);
        setCheckupResult(analysis.checkupResult);
        setLoading(false);
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, [chatMessages, language, setCheckupResult]);

  const handleDownloadReport = () => {
    const report = generateReportText();
    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `health_report_${language}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateReportText = () => {
    if (!result) return "";
    return `
═══════════════════════════════════════
        AI HEALTH - DIAGNOSIS REPORT
      Language: ${language.toUpperCase()}
═══════════════════════════════════════

Patient: ${patientProfile?.phone || "N/A"}
Age: ${patientProfile?.age || "N/A"}
Location: ${patientProfile?.location || "N/A"}
Date: ${new Date().toLocaleDateString()}

─────────────────────────────────────
    ${translate(language, "healthScore")}: ${result.healthScore}/100
    ${translate(language, "detectedCondition")}: ${result.diseaseName}
    CONDITION: ${getConditionLabel(language, result.conditionLevel).toUpperCase()}
    ${resultCopy.confidence.toUpperCase()}: ${result.similarityLevel}%
─────────────────────────────────────

SYMPTOMS:
${result.symptoms.map((s) => `  • ${s}`).join("\n")}

    ${translate(language, "safetyRecommendations")}: 
${result.safetyTips.map((t, i) => `  ${i + 1}. ${t}`).join("\n")}

═══════════════════════════════════════
  This report is AI-generated and for reference only.
  Please consult a qualified doctor for treatment.
═══════════════════════════════════════
    `.trim();
  };

  const handleContactDoctor = () => {
    // Always navigate to the contact page, but only create and send
    // the report if we have the required patient profile and result.
    if (result && patientProfile) {
      const latestUserInput = [...chatMessages].reverse().find((msg) => msg.role === "user")?.content ?? "";
      const latestFollowUpQuestion = result.followUpQuestion ?? [...chatMessages].reverse().find((msg) => msg.role === "assistant")?.content ?? "";
      const report: Report = {
        id: Date.now().toString(),
        patientName: patientProfile.phone,
        patientPhone: patientProfile.phone,
        patientAge: patientProfile.age,
        patientOccupation: patientProfile.occupation,
        patientLocation: patientProfile.location,
        patientInput: latestUserInput,
        followUpQuestion: latestFollowUpQuestion,
        checkupResult: result,
        date: new Date().toISOString(),
        language,
      };
      addPatientHistory(report);
      addDoctorReport(report);
    }

    navigate("/contact-doctor");
  };

  const level = result ? levelColors[result.conditionLevel] : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {loading ? (
          <LoadingAnalysis text={resultCopy.loading} />
        ) : result ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Health Score */}
            <div className="glass-card p-6 text-center">
              <h2 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">{translate(language, "healthScore")}</h2>
              <div className="relative mx-auto h-36 w-36">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
                  <circle cx="60" cy="60" r="50" fill="none"
                    stroke={result.healthScore > 70 ? "hsl(var(--secondary))" : result.healthScore > 40 ? "hsl(var(--accent))" : "hsl(var(--destructive))"}
                    strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${(result.healthScore / 100) * 314} 314`} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-black text-foreground">{result.healthScore}</span>
                </div>
              </div>
            </div>

            {/* Disease */}
            <div className="glass-card p-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                  <Activity className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{translate(language, "detectedCondition")}</p>
                  <h3 className="text-lg font-bold text-foreground">{result.diseaseName}</h3>
                  <div className="flex items-center gap-3 mt-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${level?.bg} ${level?.text} ${level?.border}`}>
                      {getConditionLabel(language, result.conditionLevel)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {result.similarityLevel}% {resultCopy.confidence}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Warning for severe */}
            {result.conditionLevel === "severe" && (
              <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="glass-card p-4 border-2 border-destructive/30 bg-destructive/5">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6 text-destructive flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-destructive">{translate(language, "highRiskAlert")}</h4>
                    <p className="text-sm text-muted-foreground">{translate(language, "seekMedicalAttention")}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Safety Tips */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-secondary" />
                <h3 className="font-bold text-foreground">{translate(language, "safetyRecommendations")}</h3>
              </div>
              <div className="space-y-3">
                {result.safetyTips.map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary/10 text-secondary text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-sm text-foreground">{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {result.topPredictions && result.topPredictions.length > 0 && (
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="h-5 w-5 text-primary" />
                  <h3 className="font-bold text-foreground">Top 3 Predictions</h3>
                </div>
                <div className="space-y-3">
                  {result.topPredictions.map((prediction, index) => (
                    <div key={`${prediction.diseaseName}-${index}`} className="rounded-xl border border-border bg-muted/20 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-foreground">#{index + 1} {prediction.diseaseName}</p>
                          <p className="text-sm text-muted-foreground mt-1">Model score: {prediction.score}</p>
                        </div>
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Ranked</span>
                      </div>
                      <p className="mt-3 text-sm text-foreground leading-relaxed">{prediction.explanation}</p>
                      {prediction.followUpQuestion && (
                        <p className="mt-3 text-sm text-primary font-medium">Follow-up: {prediction.followUpQuestion}</p>
                      )}
                      <div className="mt-3 text-sm text-foreground">Symptoms (from DB): {prediction.symptoms?.length ? prediction.symptoms.join(", ") : "N/A"}</div>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        {prediction.matchedSymptoms.length > 0 && (
                          <span className="rounded-full bg-secondary/10 px-2.5 py-1">Matches: {prediction.matchedSymptoms.join(", ")}</span>
                        )}
                        {prediction.missingSymptoms.length > 0 && (
                          <span className="rounded-full bg-muted px-2.5 py-1">Missing: {prediction.missingSymptoms.slice(0, 3).join(", ")}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result.followUpQuestion && (
              <div className="glass-card p-6 border border-primary/20 bg-primary/5">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Follow-up question</p>
                <p className="text-sm text-foreground">{result.followUpQuestion}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={handleContactDoctor}
                className="w-full gradient-primary text-primary-foreground py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg">
                <UserCheck className="h-5 w-5" /> {translate(language, "contactDoctor")}
              </motion.button>
              <button onClick={handleDownloadReport}
                className="w-full glass-card py-4 rounded-xl font-semibold text-foreground flex items-center justify-center gap-2 hover:bg-muted/50 transition-colors">
                <Download className="h-5 w-5 text-primary" /> {translate(language, "downloadReport")} ({language.toUpperCase()})
              </button>
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
