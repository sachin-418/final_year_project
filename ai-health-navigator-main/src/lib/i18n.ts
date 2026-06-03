export type SupportedLanguage = "en" | "hi" | "ta" | "te" | "bn" | "mr" | "kn" | "es" | "fr";

type TranslationKey =
  | "chooseLanguage"
  | "reportsInLanguage"
  | "translationPreview"
  | "currentLanguage"
  | "languageSelected"
  | "home"
  | "aiChat"
  | "language"
  | "history"
  | "dashboard"
  | "reports"
  | "welcomeBack"
  | "login"
  | "signup"
  | "patientLogin"
  | "doctorLogin"
  | "patientSignup"
  | "doctorSignup"
  | "enterDetails"
  | "useSameDetails"
  | "describeSymptoms"
  | "aiHealthAssistant"
  | "startDiagnosis"
  | "voiceAssistant"
  | "healthScore"
  | "detectedCondition"
  | "safetyRecommendations"
  | "highRiskAlert"
  | "seekMedicalAttention"
  | "downloadReport"
  | "contactDoctor"
  | "location"
  | "useMyLocation"
  | "retryPermission"
  | "locationPermissionNeeded"
  | "locationPermissionDenied"
  | "clickMapToSetLocation"
  | "fetchingAddress"
  | "noLocationSelected"
  | "locationHint"
  | "searchLanguage"
  | "patient"
  | "doctor"
  | "fullName"
  | "phoneNumber"
  | "password"
  | "loggingIn"
  | "enterPhoneAndPassword"
  | "enterTenDigitPhone"
  | "forgotPassword"
  | "needNewAccount"
  | "signUpHere"
  | "needAccount"
  | "backToRoleSelection"
  | "welcomeDr"
  | "diseaseCountByVillage"
  | "clickVillageBar"
  | "diseaseBreakdown"
  | "patientReports"
  | "pendingReports"
  | "patientReport"
  | "age"
  | "disease"
  | "score"
  | "condition"
  | "yourReply"
  | "writeSolution"
  | "scheduleAppointment"
  | "phoneOption"
  | "videoOption"
  | "inPersonOption"
  | "replied"
  | "pending"
  | "diagnosisHistory"
  | "noDiagnosisRecords"
  | "completeCheckupForHistory"
  | "doctorResponse"
  | "voiceMessage"
  | "listening";

const FALLBACK_LANGUAGE: SupportedLanguage = "en";

const TRANSLATIONS: Record<SupportedLanguage, Record<TranslationKey, string>> = {
  en: {
    chooseLanguage: "Choose Language",
    reportsInLanguage: "Reports and AI responses will follow your selected language.",
    translationPreview: "Preview how the app will speak to you.",
    currentLanguage: "Current language",
    languageSelected: "selected",
    home: "Home",
    aiChat: "AI Chat",
    language: "Language",
    history: "History",
    dashboard: "Dashboard",
    reports: "Reports",
    welcomeBack: "Welcome back",
    login: "Login",
    signup: "Sign up",
    patientLogin: "Patient Login",
    doctorLogin: "Doctor Login",
    patientSignup: "Patient Signup",
    doctorSignup: "Doctor Signup",
    enterDetails: "Enter your name and phone number to continue.",
    useSameDetails: "Use the same name and phone number you signed up with.",
    describeSymptoms: "Describe your symptoms...",
    aiHealthAssistant: "AI Health Assistant",
    startDiagnosis: "Start Diagnosis",
    voiceAssistant: "Voice Assistant",
    healthScore: "Health Score",
    detectedCondition: "Detected Condition",
    safetyRecommendations: "Safety Recommendations",
    highRiskAlert: "High Risk Alert",
    seekMedicalAttention: "Please seek medical attention immediately.",
    downloadReport: "Download Report",
    contactDoctor: "Contact Doctor",
    location: "Location",
    useMyLocation: "Use my location",
    retryPermission: "Retry Permission",
    locationPermissionNeeded: "Location access needed",
    locationPermissionDenied: "Location permission denied. You can still click the map to set it manually.",
    clickMapToSetLocation: "Click anywhere on the map or use your current location.",
    fetchingAddress: "Fetching address...",
    noLocationSelected: "No location selected yet",
    locationHint: "Tap Use my location or click the map to place a pin. Drag the pin to fine-tune.",
    searchLanguage: "Search language",
    patient: "Patient",
    doctor: "Doctor",
    fullName: "Full Name",
    phoneNumber: "Phone Number",
    password: "Password",
    loggingIn: "Logging in...",
    enterPhoneAndPassword: "Enter your phone number and password.",
    enterTenDigitPhone: "Enter a 10-digit Indian mobile number.",
    forgotPassword: "Forgot password?",
    needNewAccount: "Need a new doctor account?",
    signUpHere: "Sign up here",
    needAccount: "Need an account?",
    backToRoleSelection: "← Back to role selection",
    welcomeDr: "Welcome, Dr.",
    diseaseCountByVillage: "Disease Count by Village",
    clickVillageBar: "Click on a village bar to see disease breakdown",
    diseaseBreakdown: "Disease Breakdown",
    patientReports: "Patient Reports",
    pendingReports: "pending report",
    patientReport: "Patient Report",
    age: "Age",
    disease: "Disease",
    score: "Score",
    condition: "Condition",
    yourReply: "Your Reply",
    writeSolution: "Write your solution/prescription...",
    scheduleAppointment: "Schedule appointment (optional)",
    phoneOption: "Phone",
    videoOption: "Video",
    inPersonOption: "In-person",
    replied: "✓ Replied",
    pending: "Pending",
    diagnosisHistory: "Diagnosis History",
    noDiagnosisRecords: "No diagnosis records yet",
    completeCheckupForHistory: "Complete a check-up to see your history here",
    doctorResponse: "Doctor's Response",
    voiceMessage: "Voice message",
    listening: "Listening...",
  },
  hi: {
    chooseLanguage: "भाषा चुनें",
    reportsInLanguage: "रिपोर्ट और AI जवाब चुनी गई भाषा में दिखेंगे।",
    translationPreview: "ऐप आपको कैसे जवाब देगा, उसका पूर्वावलोकन देखें।",
    currentLanguage: "वर्तमान भाषा",
    languageSelected: "चुनी गई",
    home: "होम",
    aiChat: "AI चैट",
    language: "भाषा",
    history: "इतिहास",
    dashboard: "डैशबोर्ड",
    reports: "रिपोर्ट",
    welcomeBack: "फिर से स्वागत है",
    login: "लॉगिन",
    signup: "साइन अप",
    patientLogin: "मरीज लॉगिन",
    doctorLogin: "डॉक्टर लॉगिन",
    patientSignup: "मरीज साइन अप",
    doctorSignup: "डॉक्टर साइन अप",
    enterDetails: "आगे बढ़ने के लिए अपना नाम और फोन नंबर दर्ज करें।",
    useSameDetails: "वही नाम और फोन नंबर इस्तेमाल करें जो आपने साइन अप के समय दिया था।",
    describeSymptoms: "अपने लक्षण बताएं...",
    aiHealthAssistant: "AI स्वास्थ्य सहायक",
    startDiagnosis: "जांच शुरू करें",
    voiceAssistant: "वॉइस असिस्टेंट",
    healthScore: "स्वास्थ्य स्कोर",
    detectedCondition: "पाई गई स्थिति",
    safetyRecommendations: "सुरक्षा सुझाव",
    highRiskAlert: "उच्च जोखिम अलर्ट",
    seekMedicalAttention: "कृपया तुरंत चिकित्सा सहायता लें।",
    downloadReport: "रिपोर्ट डाउनलोड करें",
    contactDoctor: "डॉक्टर से संपर्क करें",
    location: "स्थान",
    useMyLocation: "मेरा स्थान उपयोग करें",
    retryPermission: "अनुमति फिर से प्रयास करें",
    locationPermissionNeeded: "स्थान की अनुमति चाहिए",
    locationPermissionDenied: "स्थान की अनुमति अस्वीकृत है। आप अभी भी नक्शे पर क्लिक कर सकते हैं।",
    clickMapToSetLocation: "नक्शे पर कहीं भी क्लिक करें या अपना वर्तमान स्थान उपयोग करें।",
    fetchingAddress: "पता लाया जा रहा है...",
    noLocationSelected: "अभी कोई स्थान नहीं चुना गया",
    locationHint: "मेरा स्थान उपयोग करें या पिन लगाने के लिए नक्शे पर क्लिक करें। पिन को खींचकर ठीक करें।",
    searchLanguage: "भाषा खोजें",
    patient: "मरीज",
    doctor: "डॉक्टर",
    fullName: "पूरा नाम",
    phoneNumber: "फोन नंबर",
    password: "पासवर्ड",
    loggingIn: "लॉग इन किया जा रहा है...",
    enterPhoneAndPassword: "अपना फोन नंबर और पासवर्ड दर्ज करें।",
    enterTenDigitPhone: "10 अंकों का भारतीय मोबाइल नंबर दर्ज करें।",
    forgotPassword: "पासवर्ड भूल गए?",
    needNewAccount: "नया डॉक्टर खाता चाहिए?",
    signUpHere: "यहाँ साइन अप करें",
    needAccount: "खाता चाहिए?",
    backToRoleSelection: "← भूमिका चयन पर वापस जाएं",
    welcomeDr: "स्वागत है, डॉ.",
    diseaseCountByVillage: "गांव द्वारा रोग गणना",
    clickVillageBar: "रोग विस्तारण देखने के लिए गांव की पट्टी पर क्लिक करें",
    diseaseBreakdown: "रोग विस्तारण",
    patientReports: "मरीज रिपोर्ट",
    pendingReports: "लंबित रिपोर्ट",
    patientReport: "मरीज रिपोर्ट",
    age: "आयु",
    disease: "रोग",
    score: "स्कोर",
    condition: "स्थिति",
    yourReply: "आपका जवाब",
    writeSolution: "अपना समाधान/प्रिस्क्रिप्शन लिखें...",
    scheduleAppointment: "नियुक्ति शेड्यूल करें (वैकल्पिक)",
    phoneOption: "फोन",
    videoOption: "वीडियो",
    inPersonOption: "व्यक्तिगत रूप से",
    replied: "✓ जवाब दिया गया",
    pending: "लंबित",
    diagnosisHistory: "निदान इतिहास",
    noDiagnosisRecords: "अभी तक कोई निदान रिकॉर्ड नहीं",
    completeCheckupForHistory: "अपना इतिहास यहाँ देखने के लिए एक चेकअप पूरा करें",
    doctorResponse: "डॉक्टर का जवाब",
    voiceMessage: "वॉइस संदेश",
    listening: "सुन रहे हैं...",
  },
  ta: {
    chooseLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",
    reportsInLanguage: "அறிக்கைகள் மற்றும் AI பதில்கள் நீங்கள் தேர்ந்தெடுத்த மொழியில் காணப்படும்.",
    translationPreview: "பயன்பாடு உங்களுடன் எப்படி பேசும் என்பதைப் பார்க்கவும்.",
    currentLanguage: "தற்போதைய மொழி",
    languageSelected: "தேர்ந்தெடுக்கப்பட்டது",
    home: "முகப்பு",
    aiChat: "AI அரட்டை",
    language: "மொழி",
    history: "வரலாறு",
    dashboard: "டாஷ்போர்டு",
    reports: "அறிக்கைகள்",
    welcomeBack: "மீண்டும் வரவேற்கிறோம்",
    login: "உள்நுழை",
    signup: "பதிவு செய்க",
    patientLogin: "நோயாளி உள்நுழைவு",
    doctorLogin: "மருத்துவர் உள்நுழைவு",
    patientSignup: "நோயாளி பதிவு",
    doctorSignup: "மருத்துவர் பதிவு",
    enterDetails: "தொடர உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்.",
    useSameDetails: "நீங்கள் பதிவு செய்த அதே பெயர் மற்றும் எண்ணைப் பயன்படுத்தவும்.",
    describeSymptoms: "உங்கள் அறிகுறிகளை விவரிக்கவும்...",
    aiHealthAssistant: "AI ஆரோக்கிய உதவியாளர்",
    startDiagnosis: "பரிசோதனை தொடங்கு",
    voiceAssistant: "குரல் உதவியாளர்",
    healthScore: "ஆரோக்கிய மதிப்பெண்",
    detectedCondition: "கண்டறியப்பட்ட நிலை",
    safetyRecommendations: "பாதுகாப்பு பரிந்துரைகள்",
    highRiskAlert: "அதிக ஆபத்து எச்சரிக்கை",
    seekMedicalAttention: "தயவு செய்து உடனடியாக மருத்துவ உதவி பெறுங்கள்.",
    downloadReport: "அறிக்கையைப் பதிவிறக்கு",
    contactDoctor: "மருத்துவரை தொடர்பு கொள்ளவும்",
    location: "இடம்",
    useMyLocation: "என் இருப்பிடத்தைப் பயன்படுத்து",
    retryPermission: "அனுமதியை மீண்டும் முயற்சிக்கவும்",
    locationPermissionNeeded: "இட அனுமதி தேவைப்படுகிறது",
    locationPermissionDenied: "இட அனுமதி மறுக்கப்பட்டது. நீங்கள் இன்னும் வரைபடத்தில் கிளிக் செய்யலாம்.",
    clickMapToSetLocation: "வரைபடத்தில் எங்கும் கிளிக் செய்யவும் அல்லது உங்கள் தற்போதைய இடத்தைப் பயன்படுத்தவும்.",
    fetchingAddress: "முகவரி பெறப்படுகிறது...",
    noLocationSelected: "இதுவரை இடம் தேர்ந்தெடுக்கப்படவில்லை",
    locationHint: "என் இருப்பிடத்தைப் பயன்படுத்து அல்லது வரைபடத்தில் கிளிக் செய்து பின் வைக்கவும். பினை இழுத்து சரிசெய்யலாம்.",
    searchLanguage: "மொழியைத் தேடு",
    patient: "நோயாளி",
    doctor: "மருத்துவர்",
    fullName: "முழு பெயர்",
    phoneNumber: "தொலைபேசி எண்",
    password: "கடவுச்சொல்",
    loggingIn: "உள்நுழைந்து கொண்டிருக்கிறது...",
    enterPhoneAndPassword: "உங்கள் ফோன் எண் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.",
    enterTenDigitPhone: "10 இலக்க இந்திய மொபைல் எண்ணை உள்ளிடவும்.",
    forgotPassword: "கடவுச்சொல் மறந்துவிட்டீர்களா?",
    needNewAccount: "புதிய மருத்துவர் கணக்கு வேண்டுமா?",
    signUpHere: "இங்கே பதிவு செய்க",
    needAccount: "கணக்கு வேண்டுமா?",
    backToRoleSelection: "← பாத்திரம் தேர்வுக்கு திரும்பு",
    welcomeDr: "வரவேற்கிறோம், டாக்டர்.",
    diseaseCountByVillage: "கிராமம் மூலம் நோய் எண்ணிக்கை",
    clickVillageBar: "நோய் முறிவு பார்க்க கிராம பட்டி கிளிக் செய்க",
    diseaseBreakdown: "நோய் முறிவு",
    patientReports: "நோயாளி அறிக்கைகள்",
    pendingReports: "நிலுவையிலுள்ள அறிக்கை",
    patientReport: "நோயாளி அறிக்கை",
    age: "வயது",
    disease: "நோய்",
    score: "மதிப்பெண்",
    condition: "நிலை",
    yourReply: "உங்கள் பதில்",
    writeSolution: "உங்கள் தீர்வு/பரிந்துரையை எழுதுக...",
    scheduleAppointment: "நியமனத்தை அட்டவணை செய்க (விரும்பினால்)",
    phoneOption: "ஃபோன்",
    videoOption: "வீடியோ",
    inPersonOption: "நேரில்",
    replied: "✓ பதிலளித்தார்",
    pending: "நிலுவையில்",
    diagnosisHistory: "நோயறிதல் வரலாறு",
    noDiagnosisRecords: "இன்னும் எந்த நோயறிதல் பதிவுகள் இல்லை",
    completeCheckupForHistory: "உங்கள் வரலாறு இங்கே பார்க்க முழு சோதனையை செய்க",
    doctorResponse: "மருத்துவரின் பதில்",
    voiceMessage: "குரல் செய்தி",
    listening: "கேட்டுக்கொண்டிருக்கிறோம்...",
  },
  te: {
    chooseLanguage: "భాషను ఎంచుకోండి",
    reportsInLanguage: "నివేదికలు మరియు AI సమాధానాలు మీరు ఎంచుకున్న భాషలో కనిపిస్తాయి.",
    translationPreview: "యాప్ మీతో ఎలా మాట్లాడుతుందో చూడండి.",
    currentLanguage: "ప్రస్తుత భాష",
    languageSelected: "ఎంచుకున్నారు",
    home: "హోమ్",
    aiChat: "AI చాట్",
    language: "భాష",
    history: "చరిత్ర",
    dashboard: "డాష్‌బోర్డ్",
    reports: "నివేదికలు",
    welcomeBack: "తిరిగి స్వాగతం",
    login: "లాగిన్",
    signup: "సైన్ అప్",
    patientLogin: "రోగి లాగిన్",
    doctorLogin: "వైద్యుడు లాగిన్",
    patientSignup: "రోగి నమోదు",
    doctorSignup: "వైద్యుడు నమోదు",
    enterDetails: "కొనసాగేందుకు మీ పేరు మరియు ఫోన్ నంబర్ నమోదు చేయండి.",
    useSameDetails: "మీరు సైన్ అప్ చేసిన అదే పేరు మరియు ఫోన్ నంబర్ ఉపయోగించండి.",
    describeSymptoms: "మీ లక్షణాలను వివరించండి...",
    aiHealthAssistant: "AI ఆరోగ్య సహాయకుడు",
    startDiagnosis: "పరిశీలన ప్రారంభించండి",
    voiceAssistant: "వాయిస్ అసిస్టెంట్",
    healthScore: "ఆరోగ్య స్కోరు",
    detectedCondition: "గుర్తించిన పరిస్థితి",
    safetyRecommendations: "సురక్షిత సూచనలు",
    highRiskAlert: "అధిక ప్రమాద హెచ్చరిక",
    seekMedicalAttention: "దయచేసి వెంటనే వైద్య సహాయం పొందండి.",
    downloadReport: "నివేదికను డౌన్‌లోడ్ చేయండి",
    contactDoctor: "వైద్యుడిని సంప్రదించండి",
    location: "స్థానం",
    useMyLocation: "నా స్థానాన్ని ఉపయోగించండి",
    retryPermission: "అనుమతిని మళ్లీ ప్రయత్నించండి",
    locationPermissionNeeded: "స్థాన అనుమతి అవసరం",
    locationPermissionDenied: "స్థాన అనుమతి నిరాకరించబడింది. మీరు ఇంకా మ్యాప్‌పై క్లిక్ చేయవచ్చు.",
    clickMapToSetLocation: "మ్యాప్‌పై ఎక్కడైనా క్లిక్ చేయండి లేదా మీ ప్రస్తుత స్థానాన్ని ఉపయోగించండి.",
    fetchingAddress: "చిరునామా పొందుతోంది...",
    noLocationSelected: "ఇంకా స్థానం ఎంపిక కాలేదు",
    locationHint: "నా స్థానాన్ని ఉపయోగించండి లేదా మ్యాప్‌పై క్లిక్ చేసి పిన్ పెట్టండి. పిన్‌ను లాగి సరిచేయండి.",
    searchLanguage: "భాషను వెతకండి",
    patient: "రోగి",
    doctor: "వైద్యుడు",
    fullName: "పూర్తి పేరు",
    phoneNumber: "ఫోన్ నంబర్",
    password: "పాస్‌వర్డ్",
    loggingIn: "లాగిన్ చేస్తోంది...",
    enterPhoneAndPassword: "మీ ఫోన్ నంబర్ మరియు పాస్‌వర్డ్ నమోదు చేయండి.",
    enterTenDigitPhone: "10-అంకెల భారతీయ మొబైల్ నంబర్ నమోదు చేయండి.",
    forgotPassword: "పాస్‌వర్డ్ మర్చిపోయారా?",
    needNewAccount: "కొత్త వైద్యుడు ఖాతా కావాలా?",
    signUpHere: "ఇక్కడ సైన్ అప్ చేయండి",
    needAccount: "ఖాతా కావాలా?",
    backToRoleSelection: "← పాత్ర ఎంపికకు తిరిగి వెళ్లండి",
    welcomeDr: "స్వాగతం, డా.",
    diseaseCountByVillage: "గ్రామం ద్వారా రోగ సంఖ్య",
    clickVillageBar: "రోగ విభజన చూడటానికి గ్రామ బార్‌పై క్లిక్ చేయండి",
    diseaseBreakdown: "రోగ విభజన",
    patientReports: "రోగి నివేదికలు",
    pendingReports: "ఆశ్రయం నిలుస్తున్న నివేదిక",
    patientReport: "రోగి నివేదిక",
    age: "వయస్సు",
    disease: "వ్యాధి",
    score: "స్కోరు",
    condition: "పరిస్థితి",
    yourReply: "మీ సమాధానం",
    writeSolution: "మీ పరిష్కారం/ప్రిస్క్రిప్షన్ రాయండి...",
    scheduleAppointment: "అపాయింట్‌మెంట్ షెడ్యూల్ చేయండి (ఐచ్ఛికం)",
    phoneOption: "ఫోన్",
    videoOption: "వీడియో",
    inPersonOption: "ఆన్-సైట్",
    replied: "✓ సమాధానం ఇవ్వబడింది",
    pending: "ఆశ్రయం",
    diagnosisHistory: "నిరూపణ చరిత్ర",
    noDiagnosisRecords: "ఇంకా విశ్లేషణ రికార్డ్‌లు లేవు",
    completeCheckupForHistory: "మీ చరిత్ర ఇక్కడ చూడటానికి పూర్తి పరీక్ష చేయండి",
    doctorResponse: "వైద్యుడి ప్రతిస్పందన",
    voiceMessage: "వాయిస్ సందేశం",
    listening: "వినిపిస్తుంది...",
  },
  bn: {
    chooseLanguage: "ভাষা নির্বাচন করুন",
    reportsInLanguage: "রিপোর্ট এবং AI উত্তর আপনি যে ভাষা বেছে নেবেন তাতেই দেখানো হবে।",
    translationPreview: "অ্যাপটি আপনাকে কীভাবে বলবে তা দেখুন।",
    currentLanguage: "বর্তমান ভাষা",
    languageSelected: "নির্বাচিত",
    home: "হোম",
    aiChat: "AI চ্যাট",
    language: "ভাষা",
    history: "ইতিহাস",
    dashboard: "ড্যাশবোর্ড",
    reports: "রিপোর্ট",
    welcomeBack: "আবার স্বাগতম",
    login: "লগইন",
    signup: "সাইন আপ",
    patientLogin: "রোগী লগইন",
    doctorLogin: "ডাক্তার লগইন",
    patientSignup: "রোগী সাইন আপ",
    doctorSignup: "ডাক্তার সাইন আপ",
    enterDetails: "চালিয়ে যেতে আপনার নাম এবং ফোন নম্বর লিখুন।",
    useSameDetails: "আপনি সাইন আপের সময় যে নাম ও ফোন নম্বর দিয়েছিলেন সেটি ব্যবহার করুন।",
    describeSymptoms: "আপনার উপসর্গগুলো বলুন...",
    aiHealthAssistant: "AI স্বাস্থ্য সহকারী",
    startDiagnosis: "পরীক্ষা শুরু করুন",
    voiceAssistant: "ভয়েস সহকারী",
    healthScore: "স্বাস্থ্য স্কোর",
    detectedCondition: "সনাক্ত অবস্থা",
    safetyRecommendations: "নিরাপত্তা পরামর্শ",
    highRiskAlert: "উচ্চ ঝুঁকি সতর্কতা",
    seekMedicalAttention: "দয়া করে দ্রুত চিকিৎসা সহায়তা নিন।",
    downloadReport: "রিপোর্ট ডাউনলোড করুন",
    contactDoctor: "ডাক্তারের সাথে যোগাযোগ করুন",
    location: "অবস্থান",
    useMyLocation: "আমার অবস্থান ব্যবহার করুন",
    retryPermission: "অনুমতি আবার চেষ্টা করুন",
    locationPermissionNeeded: "অবস্থানের অনুমতি প্রয়োজন",
    locationPermissionDenied: "অবস্থানের অনুমতি বাতিল হয়েছে। আপনি এখনও মানচিত্রে ক্লিক করতে পারেন।",
    clickMapToSetLocation: "মানচিত্রে যেকোনো জায়গায় ক্লিক করুন বা আপনার বর্তমান অবস্থান ব্যবহার করুন।",
    fetchingAddress: "ঠিকানা আনা হচ্ছে...",
    noLocationSelected: "এখনও কোনো অবস্থান নির্বাচন করা হয়নি",
    locationHint: "আমার অবস্থান ব্যবহার করুন বা পিন বসাতে মানচিত্রে ক্লিক করুন। পিন টেনে ঠিক করুন।",
    searchLanguage: "ভাষা খুঁজুন",
    patient: "রোগী",
    doctor: "ডাক্তার",
    fullName: "পূর্ণ নাম",
    phoneNumber: "ফোন নম্বর",
    password: "পাসওয়ার্ড",
    loggingIn: "লগ ইন করা হচ্ছে...",
    enterPhoneAndPassword: "আপনার ফোন নম্বর এবং পাসওয়ার্ড লিখুন।",
    enterTenDigitPhone: "10-অঙ্কের ভারতীয় মোবাইল নম্বর লিখুন।",
    forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
    needNewAccount: "নতুন ডাক্তার অ্যাকাউন্ট চান?",
    signUpHere: "এখানে সাইন আপ করুন",
    needAccount: "অ্যাকাউন্ট চান?",
    backToRoleSelection: "← ভূমিকা নির্বাচনে ফিরুন",
    welcomeDr: "স্বাগতম, ডা.",
    diseaseCountByVillage: "গ্রাম অনুযায়ী রোগের সংখ্যা",
    clickVillageBar: "রোগের বিশ্লেষণ দেখতে গ্রাম বার ক্লিক করুন",
    diseaseBreakdown: "রোগের বিশ্লেষণ",
    patientReports: "রোগীর রিপোর্ট",
    pendingReports: "অপেক্ষমাণ রিপোর্ট",
    patientReport: "রোগীর রিপোর্ট",
    age: "বয়স",
    disease: "রোগ",
    score: "স্কোর",
    condition: "অবস্থা",
    yourReply: "আপনার উত্তর",
    writeSolution: "আপনার সমাধান/প্রেসক্রিপশন লিখুন...",
    scheduleAppointment: "নিয়োগ সময়সূচী করুন (ঐচ্ছিক)",
    phoneOption: "ফোন",
    videoOption: "ভিডিও",
    inPersonOption: "সরাসরি",
    replied: "✓ জবাব দেওয়া হয়েছে",
    pending: "অপেক্ষমাণ",
    diagnosisHistory: "রোগ নির্ণয়ের ইতিহাস",
    noDiagnosisRecords: "এখনও কোনো রোগ নির্ণয়ের রেকর্ড নেই",
    completeCheckupForHistory: "আপনার ইতিহাস এখানে দেখতে একটি সম্পূর্ণ চেক-আপ করুন",
    doctorResponse: "ডাক্তারের উত্তর",
    voiceMessage: "কণ্ঠস্বর বার্তা",
    listening: "শুনছি...",
  },
  mr: {
    chooseLanguage: "भाषा निवडा",
    reportsInLanguage: "रिपोर्ट आणि AI उत्तरे तुम्ही निवडलेल्या भाषेत दिसतील.",
    translationPreview: "अॅप तुमच्याशी कसे बोलेल ते पहा.",
    currentLanguage: "सध्याची भाषा",
    languageSelected: "निवडलेली",
    home: "होम",
    aiChat: "AI चॅट",
    language: "भाषा",
    history: "इतिहास",
    dashboard: "डॅशबोर्ड",
    reports: "अहवाल",
    welcomeBack: "पुन्हा स्वागत आहे",
    login: "लॉगिन",
    signup: "साइन अप",
    patientLogin: "रुग्ण लॉगिन",
    doctorLogin: "डॉक्टर लॉगिन",
    patientSignup: "रुग्ण साइन अप",
    doctorSignup: "डॉक्टर साइन अप",
    enterDetails: "पुढे जाण्यासाठी तुमचे नाव आणि फोन नंबर टाका.",
    useSameDetails: "तुम्ही साइन अप करताना दिलेले तेच नाव आणि फोन नंबर वापरा.",
    describeSymptoms: "तुमची लक्षणे सांगा...",
    aiHealthAssistant: "AI आरोग्य सहाय्यक",
    startDiagnosis: "तपासणी सुरू करा",
    voiceAssistant: "व्हॉइस असिस्टंट",
    healthScore: "आरोग्य स्कोअर",
    detectedCondition: "ओळखलेली स्थिती",
    safetyRecommendations: "सुरक्षा सूचना",
    highRiskAlert: "उच्च धोका इशारा",
    seekMedicalAttention: "कृपया त्वरित वैद्यकीय मदत घ्या.",
    downloadReport: "अहवाल डाउनलोड करा",
    contactDoctor: "डॉक्टरांशी संपर्क करा",
    location: "स्थान",
    useMyLocation: "माझे स्थान वापरा",
    retryPermission: "परवानगी पुन्हा प्रयत्न करा",
    locationPermissionNeeded: "स्थान परवानगी आवश्यक आहे",
    locationPermissionDenied: "स्थान परवानगी नाकारली गेली आहे. तुम्ही अजूनही नकाशावर क्लिक करू शकता.",
    clickMapToSetLocation: "नकाशावर कुठेही क्लिक करा किंवा तुमचे सध्याचे स्थान वापरा.",
    fetchingAddress: "पत्ता आणला जात आहे...",
    noLocationSelected: "अजून कोणतेही स्थान निवडलेले नाही",
    locationHint: "माझे स्थान वापरा किंवा पिन ठेवण्यासाठी नकाशावर क्लिक करा. पिन ओढून समायोजित करा.",
    searchLanguage: "भाषा शोधा",
    patient: "रुग्ण",
    doctor: "डॉक्टर",
    fullName: "पूर्ण नाव",
    phoneNumber: "फोन नंबर",
    password: "पासवर्ड",
    loggingIn: "लॉग इन केले जात आहे...",
    enterPhoneAndPassword: "तुमचा फोन नंबर आणि पासवर्ड टाका.",
    enterTenDigitPhone: "10 अंकी भारतीय मोबाइल नंबर टाका.",
    forgotPassword: "पासवर्ड विसरलात?",
    needNewAccount: "नवीन डॉक्टर खाते हवे?",
    signUpHere: "येथे साइन अप करा",
    needAccount: "खाते हवे?",
    backToRoleSelection: "← भूमिका निवडकीला परत जा",
    welcomeDr: "स्वागत आहे, डॉ.",
    diseaseCountByVillage: "गावाद्वारे रोग मणे",
    clickVillageBar: "रोग विभाजन पाहण्यासाठी गाव बारवर क्लिक करा",
    diseaseBreakdown: "रोग विभाजन",
    patientReports: "रुग्ण अहवाल",
    pendingReports: "प्रलंबित अहवाल",
    patientReport: "रुग्ण अहवाल",
    age: "वय",
    disease: "रोग",
    score: "स्कोअर",
    condition: "स्थिती",
    yourReply: "तुमचे उत्तर",
    writeSolution: "तुमचे समाधान/प्रिस्क्रिप्शन लिहा...",
    scheduleAppointment: "नियुक्ती शेड्यूल करा (वैकल्पिक)",
    phoneOption: "फोन",
    videoOption: "व्हिडिओ",
    inPersonOption: "व्यक्तिगत",
    replied: "✓ उत्तर दिलेले",
    pending: "प्रलंबित",
    diagnosisHistory: "निदान इतिहास",
    noDiagnosisRecords: "अजून कोणतेही निदान रेकॉर्ड नाहीत",
    completeCheckupForHistory: "येथे तुमचा इतिहास पाहण्यासाठी संपूर्ण तपासणी पूर्ण करा",
    doctorResponse: "डॉक्टरचे उत्तर",
    voiceMessage: "व्हॉइस संदेश",
    listening: "ऐकत आहे...",
  },
  kn: {
    chooseLanguage: "ಭಾಷೆಯನ್ನು ಆರಿಸಿ",
    reportsInLanguage: "ನಿಮ್ಮ ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ವರದಿ ಮತ್ತು AI ಉತ್ತರಗಳು ತೋರಿಸುತ್ತವೆ.",
    translationPreview: "ಆ್ಯಪ್ ನಿಮ್ಮೊಂದಿಗೆ ಹೇಗೆ ಮಾತನಾಡುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.",
    currentLanguage: "ಪ್ರಸ್ತುತ ಭಾಷೆ",
    languageSelected: "ಆಯ್ಕೆಯಾಗಿದೆ",
    home: "ಮುಖಪುಟ",
    aiChat: "AI ಚಾಟ್",
    language: "ಭಾಷೆ",
    history: "ಇತಿಹಾಸ",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    reports: "ವರದಿಗಳು",
    welcomeBack: "ಮತ್ತೆ ಸ್ವಾಗತ",
    login: "ಲಾಗಿನ್",
    signup: "ಸೈನ್ ಅಪ್",
    patientLogin: "ರೋಗಿ ಲಾಗಿನ್",
    doctorLogin: "ವೈದ್ಯರು ಲಾಗಿನ್",
    patientSignup: "ರೋಗಿ ಸೈನ್ ಅಪ್",
    doctorSignup: "ವೈದ್ಯರು ಸೈನ್ ಅಪ್",
    enterDetails: "ಮುಂದುವರಿಯಲು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
    useSameDetails: "ಸೈನ್ ಅಪ್ ಮಾಡುವಾಗ ನೀಡಿದ್ದ ಅದೇ ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ಬಳಸಿ.",
    describeSymptoms: "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ...",
    aiHealthAssistant: "AI ಆರೋಗ್ಯ ಸಹಾಯಕ",
    startDiagnosis: "ಪರಿಶೀಲನೆ ಪ್ರಾರಂಭಿಸಿ",
    voiceAssistant: "ಧ್ವನಿ ಸಹಾಯಕ",
    healthScore: "ಆರೋಗ್ಯ ಅಂಕ",
    detectedCondition: "ಪತ್ತೆಯಾದ ಸ್ಥಿತಿ",
    safetyRecommendations: "ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು",
    highRiskAlert: "ಹೈ-ರಿಸ್ಕ್ ಎಚ್ಚರಿಕೆ",
    seekMedicalAttention: "ದಯವಿಟ್ಟು ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    downloadReport: "ವರದಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    contactDoctor: "ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ",
    location: "ಸ್ಥಳ",
    useMyLocation: "ನನ್ನ ಸ್ಥಳವನ್ನು ಬಳಸಿ",
    retryPermission: "ಅನುಮತಿಯನ್ನು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    locationPermissionNeeded: "ಸ್ಥಳ ಅನುಮತಿ ಬೇಕಾಗಿದೆ",
    locationPermissionDenied: "ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ನೀವು ಇನ್ನೂ ನಕ್ಷೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಬಹುದು.",
    clickMapToSetLocation: "ನಕ್ಷೆಯ ಮೇಲೆ ಎಲ್ಲಿಯಾದರೂ ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಬಳಸಿ.",
    fetchingAddress: "ವಿಳಾಸವನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
    noLocationSelected: "ಇನ್ನೂ ಯಾವುದೇ ಸ್ಥಳ ಆಯ್ಕೆ ಮಾಡಲಾಗಿಲ್ಲ",
    locationHint: "ನನ್ನ ಸ್ಥಳವನ್ನು ಬಳಸಿ ಅಥವಾ ಪಿನ್ ಹಾಕಲು ನಕ್ಷೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ. ಪಿನ್ ಅನ್ನು ಎಳೆದು ಸರಿಪಡಿಸಿ.",
    searchLanguage: "ಭಾಷೆಯನ್ನು ಹುಡುಕಿ",
    patient: "ರೋಗಿ",
    doctor: "ವೈದ್ಯರು",
    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    phoneNumber: "ಫೋನ್ ಸಂಖ್ಯೆ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    loggingIn: "ಲಾಗಿನ್ ಆಗುತ್ತಿದೆ...",
    enterPhoneAndPassword: "ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.",
    enterTenDigitPhone: "10-ಅಂಕೆ ಭಾರತೀಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
    forgotPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?",
    needNewAccount: "ಹೊಸ ವೈದ್ಯ ಖಾತೆ ಬೇಕೋ?",
    signUpHere: "ಇಲ್ಲಿ ಸೈನ್ ಅಪ್ ಮಾಡಿ",
    needAccount: "ಖಾತೆ ಬೇಕೋ?",
    backToRoleSelection: "← ಭೂಮಿಕೆ ಆಯ್ಕೆಗೆ ಹಿಂತಿರುಗಿ",
    welcomeDr: "ಸ್ವಾಗತ, ಡಾ.",
    diseaseCountByVillage: "ಗ್ರಾಮದ ಮೂಲಕ ರೋಗ ಸಂಖ್ಯೆ",
    clickVillageBar: "ರೋಗ ವಿಭಜನ ನೋಡಲು ಗ್ರಾಮ ಬಾರ್ ಕ್ಲಿಕ್ ಮಾಡಿ",
    diseaseBreakdown: "ರೋಗ ವಿಭಜನ",
    patientReports: "ರೋಗಿ ವರದಿಗಳು",
    pendingReports: "ಬಾಕಿ ವರದಿ",
    patientReport: "ರೋಗಿ ವರದಿ",
    age: "ವಯಸ್ಸು",
    disease: "ರೋಗ",
    score: "ಸ್ಕೋರ್",
    condition: "ಸ್ಥಿತಿ",
    yourReply: "ನಿಮ್ಮ ಪ್ರತ್ಯುತ್ತರ",
    writeSolution: "ನಿಮ್ಮ ಪರಿಹಾರ/ಪ್ರೆಸ್ಕ್ರಿಪ್ಷನ್ ಬರೆಯಿರಿ...",
    scheduleAppointment: "ನೇಮಕಾತಿ ನಿಗದಿ ಮಾಡಿ (ಐಚ್ಛಿಕ)",
    phoneOption: "ಫೋನ್",
    videoOption: "ವೀಡಿಯೋ",
    inPersonOption: "ವ್ಯಕ್ತಿಗತವಾಗಿ",
    replied: "✓ ಪ್ರತ್ಯುತ್ತರ ನೀಡಿದ",
    pending: "ಬಾಕಿ",
    diagnosisHistory: "ರೋಗ ನಿರ್ಣಯ ಇತಿಹಾಸ",
    noDiagnosisRecords: "ಇನ್ನೂ ಯಾವುದೇ ರೋಗ ನಿರ್ಣಯ ಡೇಟಾ ಇಲ್ಲ",
    completeCheckupForHistory: "ನಿಮ್ಮ ಇತಿಹಾಸ ಇಲ್ಲಿ ನೋಡಲು ಸಂಪೂರ್ಣ ಪರಿಶೀಲನೆ ಮಾಡಿ",
    doctorResponse: "ವೈದ್ಯರ ಪ್ರತ್ಯುತ್ತರ",
    voiceMessage: "ಧ್ವನಿ ಸಂದೇಶ",
    listening: "ಕೇಳುತ್ತಿದೆ...",
  },
  es: {
    chooseLanguage: "Elegir idioma",
    reportsInLanguage: "Los informes y las respuestas de la IA se mostrarán en el idioma elegido.",
    translationPreview: "Mira cómo te hablará la app.",
    currentLanguage: "Idioma actual",
    languageSelected: "seleccionado",
    home: "Inicio",
    aiChat: "Chat AI",
    language: "Idioma",
    history: "Historial",
    dashboard: "Panel",
    reports: "Informes",
    welcomeBack: "Bienvenido de nuevo",
    login: "Iniciar sesión",
    signup: "Registrarse",
    patientLogin: "Inicio de paciente",
    doctorLogin: "Inicio de doctor",
    patientSignup: "Registro de paciente",
    doctorSignup: "Registro de doctor",
    enterDetails: "Ingresa tu nombre y número de teléfono para continuar.",
    useSameDetails: "Usa el mismo nombre y número de teléfono que registraste.",
    describeSymptoms: "Describe tus síntomas...",
    aiHealthAssistant: "Asistente de salud AI",
    startDiagnosis: "Comenzar diagnóstico",
    voiceAssistant: "Asistente de voz",
    healthScore: "Puntuación de salud",
    detectedCondition: "Condición detectada",
    safetyRecommendations: "Recomendaciones de seguridad",
    highRiskAlert: "Alerta de alto riesgo",
    seekMedicalAttention: "Busca atención médica de inmediato.",
    downloadReport: "Descargar informe",
    contactDoctor: "Contactar doctor",
    location: "Ubicación",
    useMyLocation: "Usar mi ubicación",
    retryPermission: "Reintentar permiso",
    locationPermissionNeeded: "Se necesita permiso de ubicación",
    locationPermissionDenied: "Permiso de ubicación denegado. Aún puedes hacer clic en el mapa.",
    clickMapToSetLocation: "Haz clic en cualquier lugar del mapa o usa tu ubicación actual.",
    fetchingAddress: "Obteniendo dirección...",
    noLocationSelected: "Aún no se ha seleccionado ninguna ubicación",
    locationHint: "Pulsa Usar mi ubicación o haz clic en el mapa para colocar un pin. Arrastra el pin para ajustar.",
    searchLanguage: "Buscar idioma",
    patient: "Paciente",
    doctor: "Doctor",
    fullName: "Nombre completo",
    phoneNumber: "Número de teléfono",
    password: "Contraseña",
    loggingIn: "Iniciando sesión...",
    enterPhoneAndPassword: "Ingresa tu número de teléfono y contraseña.",
    enterTenDigitPhone: "Ingresa un número de móvil indio de 10 dígitos.",
    forgotPassword: "¿Olvidaste la contraseña?",
    needNewAccount: "¿Necesitas una nueva cuenta de doctor?",
    signUpHere: "Regístrate aquí",
    needAccount: "¿Necesitas una cuenta?",
    backToRoleSelection: "← Volver a la selección de rol",
    welcomeDr: "Bienvenido, Dr.",
    diseaseCountByVillage: "Recuento de enfermedades por pueblo",
    clickVillageBar: "Haz clic en la barra del pueblo para ver el desglose de enfermedades",
    diseaseBreakdown: "Desglose de enfermedades",
    patientReports: "Informes de pacientes",
    pendingReports: "informe pendiente",
    patientReport: "Informe de paciente",
    age: "Edad",
    disease: "Enfermedad",
    score: "Puntuación",
    condition: "Condición",
    yourReply: "Tu respuesta",
    writeSolution: "Escribe tu solución/prescripción...",
    scheduleAppointment: "Programar cita (opcional)",
    phoneOption: "Teléfono",
    videoOption: "Vídeo",
    inPersonOption: "En persona",
    replied: "✓ Respondido",
    pending: "Pendiente",
    diagnosisHistory: "Historial de diagnóstico",
    noDiagnosisRecords: "No hay registros de diagnóstico aún",
    completeCheckupForHistory: "Completa un chequeo para ver tu historial aquí",
    doctorResponse: "Respuesta del doctor",
    voiceMessage: "Mensaje de voz",
    listening: "Escuchando...",
  },
  fr: {
    chooseLanguage: "Choisir la langue",
    reportsInLanguage: "Les rapports et les réponses de l'IA seront affichés dans la langue choisie.",
    translationPreview: "Voyez comment l'application vous parlera.",
    currentLanguage: "Langue actuelle",
    languageSelected: "sélectionnée",
    home: "Accueil",
    aiChat: "Chat IA",
    language: "Langue",
    history: "Historique",
    dashboard: "Tableau de bord",
    reports: "Rapports",
    welcomeBack: "Bon retour",
    login: "Connexion",
    signup: "Inscription",
    patientLogin: "Connexion patient",
    doctorLogin: "Connexion médecin",
    patientSignup: "Inscription patient",
    doctorSignup: "Inscription médecin",
    enterDetails: "Entrez votre nom et votre numéro de téléphone pour continuer.",
    useSameDetails: "Utilisez le même nom et le même numéro de téléphone que lors de l'inscription.",
    describeSymptoms: "Décrivez vos symptômes...",
    aiHealthAssistant: "Assistant santé IA",
    startDiagnosis: "Commencer le diagnostic",
    voiceAssistant: "Assistant vocal",
    healthScore: "Score de santé",
    detectedCondition: "Condition détectée",
    safetyRecommendations: "Recommandations de sécurité",
    highRiskAlert: "Alerte de haut risque",
    seekMedicalAttention: "Veuillez consulter un médecin immédiatement.",
    downloadReport: "Télécharger le rapport",
    contactDoctor: "Contacter le médecin",
    location: "Emplacement",
    useMyLocation: "Utiliser ma position",
    retryPermission: "Réessayer l'autorisation",
    locationPermissionNeeded: "Autorisation de localisation requise",
    locationPermissionDenied: "Autorisation de localisation refusée. Vous pouvez toujours cliquer sur la carte.",
    clickMapToSetLocation: "Cliquez n'importe où sur la carte ou utilisez votre position actuelle.",
    fetchingAddress: "Récupération de l'adresse...",
    noLocationSelected: "Aucun emplacement sélectionné pour le moment",
    locationHint: "Appuyez sur Utiliser ma position ou cliquez sur la carte pour placer une épingle. Faites glisser l'épingle pour ajuster.",
    searchLanguage: "Rechercher une langue",
    patient: "Patient",
    doctor: "Médecin",
    fullName: "Nom complet",
    phoneNumber: "Numéro de téléphone",
    password: "Mot de passe",
    loggingIn: "Connexion en cours...",
    enterPhoneAndPassword: "Entrez votre numéro de téléphone et votre mot de passe.",
    enterTenDigitPhone: "Entrez un numéro de téléphone mobile indien à 10 chiffres.",
    forgotPassword: "Mot de passe oublié?",
    needNewAccount: "Besoin d'un nouveau compte médecin?",
    signUpHere: "Inscrivez-vous ici",
    needAccount: "Besoin d'un compte?",
    backToRoleSelection: "← Retour à la sélection des rôles",
    welcomeDr: "Bienvenue, Dr.",
    diseaseCountByVillage: "Nombre de maladies par village",
    clickVillageBar: "Cliquez sur la barre du village pour voir la répartition des maladies",
    diseaseBreakdown: "Répartition des maladies",
    patientReports: "Rapports des patients",
    pendingReports: "rapport en attente",
    patientReport: "Rapport du patient",
    age: "Âge",
    disease: "Maladie",
    score: "Score",
    condition: "Condition",
    yourReply: "Votre réponse",
    writeSolution: "Écrivez votre solution/ordonnance...",
    scheduleAppointment: "Planifier un rendez-vous (facultatif)",
    phoneOption: "Téléphone",
    videoOption: "Vidéo",
    inPersonOption: "En personne",
    replied: "✓ Répondu",
    pending: "En attente",
    diagnosisHistory: "Historique des diagnostics",
    noDiagnosisRecords: "Pas encore d'antécédents diagnostiques",
    completeCheckupForHistory: "Effectuez un bilan complet pour voir votre historique ici",
    doctorResponse: "Réponse du médecin",
    voiceMessage: "Message vocal",
    listening: "Écoute...",
  },
};

const MOCK_RESPONSES: Record<SupportedLanguage, string[]> = {
  en: [
    "Based on the symptoms you've described, this could indicate a mild viral infection. Common symptoms include fever, body ache, and fatigue.",
    "I understand you're experiencing skin irritation. This could be related to a fungal infection or allergic reaction. Uploading an image would help me provide a more accurate assessment.",
    "Thank you for sharing. The symptoms suggest a possible respiratory condition. I'd recommend getting a proper check-up. Would you like to proceed with a full health assessment?",
    "Based on the information provided, I can see some concerning patterns. Let me analyze this further. I recommend proceeding to the check-up for a detailed health score and diagnosis.",
  ],
  hi: [
    "आपके बताए गए लक्षण हल्के वायरल संक्रमण की ओर संकेत कर सकते हैं। सामान्य लक्षणों में बुखार, शरीर दर्द और थकान शामिल हैं।",
    "मुझे समझ में आता है कि आपको त्वचा में जलन हो रही है। यह फंगल इन्फेक्शन या एलर्जी से जुड़ा हो सकता है। छवि अपलोड करने से मैं अधिक सटीक आकलन कर पाऊंगा।",
    "साझा करने के लिए धन्यवाद। लक्षण किसी संभावित श्वसन समस्या का संकेत देते हैं। मैं सही जांच कराने की सलाह दूंगा। क्या आप पूरी स्वास्थ्य जांच आगे बढ़ाना चाहेंगे?",
    "दिए गए विवरण के आधार पर कुछ चिंताजनक पैटर्न दिख रहे हैं। मैं आगे विश्लेषण करता हूँ। विस्तृत स्वास्थ्य स्कोर और निदान के लिए चेकअप जारी रखने की सलाह देता हूँ।",
  ],
  ta: [
    "நீங்கள் விளக்கிய அறிகுறிகள் லேசான வைரஸ் தொற்றைக் குறிக்கலாம். பொதுவான அறிகுறிகள் காய்ச்சல், உடல் வலி, மற்றும் சோர்வு ஆகும்.",
    "உங்களுக்கு தோல் எரிச்சல் இருப்பதைப் புரிந்துகொள்கிறேன். இது பூஞ்சை தொற்று அல்லது ஒவ்வாமை எதிர்வினையுடன் தொடர்புடையதாக இருக்கலாம். ஒரு படத்தை பதிவேற்றினால் நான் மேலும் துல்லியமாக மதிப்பிட முடியும்.",
    "பகிர்ந்ததற்கு நன்றி. அறிகுறிகள் சுவாசக் கோளாறு இருக்கலாம் என்பதைக் காட்டுகின்றன. சரியான சோதனை செய்ய பரிந்துரைக்கிறேன். முழு ஆரோக்கிய மதிப்பீட்டை தொடர விரும்புகிறீர்களா?",
    "கொடுக்கப்பட்ட தகவலின் அடிப்படையில் சில கவலைக்கிடமான வடிவங்கள் தெரிகின்றன. இதை மேலும் பகுப்பாய்வு செய்கிறேன். விரிவான ஆரோக்கிய மதிப்பெண் மற்றும் நோயறிதலுக்காக சோதனையை தொடர பரிந்துரைக்கிறேன்.",
  ],
  te: [
    "మీరు వివరించిన లక్షణాలు స్వల్ప వైరల్ ఇన్ఫెక్షన్‌ను సూచించవచ్చు. సాధారణ లక్షణాల్లో జ్వరం, శరీర నొప్పి, అలసట ఉన్నాయి.",
    "మీకు చర్మ ఇబ్బంది ఉన్నట్లు అర్థమవుతోంది. ఇది ఫంగల్ ఇన్ఫెక్షన్ లేదా అలర్జీ ప్రతిచర్యకు సంబంధించినదై ఉండొచ్చు. ఒక చిత్రం అప్లోడ్ చేస్తే నేను మరింత ఖచ్చితంగా అంచనా వేయగలను.",
    "పంచుకున్నందుకు ధన్యవాదాలు. ఈ లక్షణాలు శ్వాస సంబంధిత సమస్య ఉండే అవకాశం చూపుతున్నాయి. సరైన చెక్-అప్ చేయించుకోవాలని సిఫార్సు చేస్తున్నాను. పూర్తి ఆరోగ్య అంచనాను కొనసాగించాలనుకుంటున్నారా?",
    "ఇచ్చిన సమాచారం ఆధారంగా కొన్ని ఆందోళనకరమైన నమూనాలు కనిపిస్తున్నాయి. నేను ఇంకా విశ్లేషిస్తాను. వివరమైన ఆరోగ్య స్కోరు మరియు నిర్ధారణ కోసం చెక్-అప్ కొనసాగించమని సూచిస్తున్నాను.",
  ],
  bn: [
    "আপনার বর্ণিত লক্ষণগুলি হালকা ভাইরাল সংক্রমণের ইঙ্গিত দিতে পারে। সাধারণ লক্ষণগুলির মধ্যে জ্বর, শরীর ব্যথা এবং ক্লান্তি রয়েছে।",
    "আমি বুঝতে পারছি আপনি ত্বকে জ্বালা অনুভব করছেন। এটি ফাঙ্গাল সংক্রমণ বা অ্যালার্জির প্রতিক্রিয়ার সাথে সম্পর্কিত হতে পারে। একটি ছবি আপলোড করলে আমি আরও সঠিকভাবে মূল্যায়ন করতে পারব।",
    "শেয়ার করার জন্য ধন্যবাদ। লক্ষণগুলো সম্ভাব্য শ্বাসযন্ত্রের সমস্যার ইঙ্গিত দিচ্ছে। সঠিক চেক-আপ করানোর পরামর্শ দিচ্ছি। আপনি কি পূর্ণ স্বাস্থ্য মূল্যায়ন চালিয়ে যেতে চান?",
    "দেওয়া তথ্যের ভিত্তিতে কিছু উদ্বেগজনক প্যাটার্ন দেখা যাচ্ছে। আমি আরও বিশ্লেষণ করছি। বিস্তারিত স্বাস্থ্য স্কোর ও রোগনির্ণয়ের জন্য চেক-আপ চালিয়ে যেতে পরামর্শ দিচ্ছি।",
  ],
  mr: [
    "तुम्ही सांगितलेल्या लक्षणांवरून हलका व्हायरल इन्फेक्शन असू शकतो. सामान्य लक्षणांमध्ये ताप, अंगदुखी आणि थकवा यांचा समावेश होतो.",
    "तुमच्या त्वचेवर त्रास होत असल्याचे समजते. हे बुरशीजन्य संसर्ग किंवा अॅलर्जीच्या प्रतिक्रियेशी संबंधित असू शकते. फोटो अपलोड केल्यास मी अधिक अचूक अंदाज देऊ शकतो.",
    "माहिती शेअर केल्याबद्दल धन्यवाद. लक्षणे संभाव्य श्वसन समस्येकडे निर्देश करत आहेत. योग्य तपासणी करून घेण्याची शिफारस करतो. तुम्हाला पूर्ण आरोग्य मूल्यांकन सुरू करायचे आहे का?",
    "दिलेल्या माहितीनुसार काही चिंताजनक नमुने दिसत आहेत. मी याचा पुढे अभ्यास करतो. तपशीलवार आरोग्य स्कोअर आणि निदानासाठी चेक-अप पुढे सुरू ठेवण्याची शिफारस करतो.",
  ],
  kn: [
    "ನೀವು ವಿವರಿಸಿದ ಲಕ್ಷಣಗಳು ಸೌಮ್ಯ ವೈರಲ್ ಸೋಂಕಿನ ಸೂಚನೆ ನೀಡಬಹುದು. ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳಲ್ಲಿ ಜ್ವರ, ದೇಹ ನೋವು, ಮತ್ತು ದಣಿವು ಸೇರಿವೆ.",
    "ನಿಮಗೆ ಚರ್ಮದಲ್ಲಿ ಕಿರಿಕಿರಿ ಆಗುತ್ತಿದೆ ಎಂಬುದು ನನಗೆ ಅರ್ಥವಾಗಿದೆ. ಇದು ಫಂಗಲ್ ಸೋಂಕು ಅಥವಾ ಅಲರ್ಜಿಯ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಸಂಬಂಧಿಸಿರಬಹುದು. ಒಂದು ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿದರೆ ನಾನು ಇನ್ನಷ್ಟು ನಿಖರವಾಗಿ ಅಂದಾಜಿಸಬಹುದು.",
    "ಹಂಚಿಕೊಂಡಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ಲಕ್ಷಣಗಳು ಸಂಭವನೀಯ ಉಸಿರಾಟದ ಸಮಸ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತಿವೆ. ಸರಿಯಾದ ಚೆಕ್-ಅಪ್ ಮಾಡಿಸಿಕೊಳ್ಳಲು ಸಲಹೆ ನೀಡುತ್ತೇನೆ. ನೀವು ಪೂರ್ಣ ಆರೋಗ್ಯ ಮೌಲ್ಯಮಾಪನವನ್ನು ಮುಂದುವರೆಸಲು ಬಯಸುವಿರಾ?",
    "ಕೊಟ್ಟ ಮಾಹಿತಿಯ ಆಧಾರದ ಮೇಲೆ ಕೆಲವು ಚಿಂತಾಜನಕ ಮಾದರಿಗಳು ಕಾಣಿಸುತ್ತಿವೆ. ನಾನು ಇದನ್ನು ಇನ್ನಷ್ಟು ವಿಶ್ಲೇಷಿಸುತ್ತೇನೆ. ವಿವರವಾದ ಆರೋಗ್ಯ ಅಂಕ ಮತ್ತು ನಿರ್ಣಯಕ್ಕಾಗಿ ಚೆಕ್-ಅಪ್ ಮುಂದುವರಿಸಲು ಶಿಫಾರಸು ಮಾಡುತ್ತೇನೆ.",
  ],
  es: [
    "Según los síntomas que describiste, esto podría indicar una infección viral leve. Los síntomas comunes incluyen fiebre, dolor corporal y fatiga.",
    "Entiendo que tienes irritación en la piel. Esto podría estar relacionado con una infección por hongos o una reacción alérgica. Subir una imagen me ayudaría a evaluar con más precisión.",
    "Gracias por compartirlo. Los síntomas sugieren una posible afección respiratoria. Te recomiendo hacerte un chequeo adecuado. ¿Quieres continuar con una evaluación completa?",
    "Según la información proporcionada, veo algunos patrones preocupantes. Déjame analizarlo más a fondo. Recomiendo continuar con el chequeo para obtener una puntuación de salud y diagnóstico detallados.",
  ],
  fr: [
    "D'après les symptômes décrits, cela pourrait indiquer une légère infection virale. Les symptômes courants comprennent de la fièvre, des douleurs corporelles et de la fatigue.",
    "Je comprends que vous avez une irritation cutanée. Cela pourrait être lié à une infection fongique ou à une réaction allergique. Le téléchargement d'une image m'aiderait à évaluer plus précisément.",
    "Merci pour le partage. Les symptômes suggèrent une possible affection respiratoire. Je vous recommande un examen approprié. Voulez-vous poursuivre avec une évaluation complète ?",
    "D'après les informations fournies, je vois des schémas préoccupants. Laissez-moi analyser cela plus en détail. Je recommande de poursuivre le bilan pour un score de santé et un diagnostic détaillés.",
  ],
};

export const translate = (language: SupportedLanguage | string, key: TranslationKey): string => {
  const resolvedLanguage = (language in TRANSLATIONS ? language : FALLBACK_LANGUAGE) as SupportedLanguage;
  return TRANSLATIONS[resolvedLanguage][key] ?? TRANSLATIONS[FALLBACK_LANGUAGE][key];
};

export const getLocalizedChatResponses = (language: SupportedLanguage | string): string[] => {
  const resolvedLanguage = (language in MOCK_RESPONSES ? language : FALLBACK_LANGUAGE) as SupportedLanguage;
  return MOCK_RESPONSES[resolvedLanguage] ?? MOCK_RESPONSES[FALLBACK_LANGUAGE];
};

export const getLanguageName = (language: SupportedLanguage | string): string => {
  switch (language) {
    case "hi": return "हिन्दी";
    case "ta": return "தமிழ்";
    case "te": return "తెలుగు";
    case "bn": return "বাংলা";
    case "mr": return "मराठी";
    case "kn": return "ಕನ್ನಡ";
    case "es": return "Español";
    case "fr": return "Français";
    default: return "English";
  }
};

// Symptom analysis for intelligent responses
const SYMPTOM_KEYWORDS: Record<string, string[]> = {
  respiratory: [
    "cough", "coughing", "throat", "cold", "sneeze", "asthma", "shortness", "breath", 
    "wheezing", "bronchitis", "pneumonia", "respiratory", "congestion", "runny nose",
    "खांसी", "गले", "सर्दी", "छींक", "अस्थमा", "साँस", "ब्रोंकाइटिस", "निमोनिया",
    "কাশি", "গলা", "সর্দি", "হাঁচি", "হাঁপানি", "শ্বাস",
    "खोकल्यामुळे", "घसरान", "सर्दी", "गुबगुबण्या", "दम्यातून"
  ],
  fever: [
    "fever", "temperature", "hot", "burning", "heat", "feverish", "chills", "sweating",
    "बुखार", "तापमान", "गर्म", "ताप", "कंपकंपी", "पसीना",
    "জ্বর", "তাপমাত্রা", "গরম", "ঠান্ডা", "ঘাম",
    "ताप", "गरम", "थंड", "घाम", "वारा"
  ],
  pain: [
    "pain", "ache", "hurt", "sore", "discomfort", "aching", "throbbing", "stiff",
    "दर्द", "पीड़ा", "चोट", "तकलीफ", "बेचैनी", "अकड़न",
    "ব্যথা", "সংবেদনশীলতা", "অস্বস্তি", "শক্ত",
    "दुखापण", "वेदना", "अस्वस्थता", "कडकडणे"
  ],
  stomach: [
    "stomach", "nausea", "vomit", "diarrhea", "constipation", "indigestion", "cramp", 
    "gastric", "abdomen", "belly", "intestine", "acidity",
    "पेट", "मिचली", "उल्टी", "दस्त", "कब्ज", "अपच", "पेट दर्द",
    "পেট", "বমি", "ডায়রিয়া", "কোষ্ঠকাঠিন্য", "অজীর্ণ",
    "पोट", "उलट्या", "दस्त", "बद्धकोष्ठता", "जीर्णक्रिया"
  ],
  skin: [
    "skin", "rash", "itching", "itchy", "irritation", "eczema", "psoriasis", "burn",
    "acne", "pimple", "allergy", "hives", "fungal", "infection",
    "त्वचा", "खुजली", "खुजलाहट", "एक्जिमा", "सोरायसिस", "जलन",
    "ত্বক", "ফুসকুড়ি", "চুলকানি", "অ্যালার্জি", "সংক্রমণ",
    "त्वचा", "खुजली", "चर्मरोग", "संक्रमण"
  ],
  general: [
    "tired", "fatigue", "weakness", "tired", "weak", "exhausted", "lethargic",
    "थकान", "कमजोरी", "सुस्ती", "थका",
    "ক্লান্তি", "দুর্বলতা", "অবসন্নতা",
    "थकवा", "दुर्बलता", "शक्तीहीनता"
  ]
};

const getSymptomCategory = (input: string): string[] => {
  const lowerInput = input.toLowerCase();
  const categories: string[] = [];

  Object.entries(SYMPTOM_KEYWORDS).forEach(([category, keywords]) => {
    if (keywords.some(keyword => lowerInput.includes(keyword))) {
      categories.push(category);
    }
  });

  return categories.length > 0 ? categories : ["unknown"];
};

const SYMPTOM_RESPONSES: Record<SupportedLanguage, Record<string, string[]>> = {
  en: {
    respiratory: [
      "I see you're experiencing respiratory symptoms. This could indicate a viral infection, allergies, or asthma. I recommend monitoring your symptoms and consulting a doctor if they persist for more than a week.",
      "Based on your symptoms, it sounds like you might have a cold or mild respiratory infection. Stay hydrated and get adequate rest. If breathing becomes difficult, seek immediate medical attention.",
      "Respiratory issues can range from mild to severe. Let me ask: Do you have a fever along with these symptoms? This would help me provide a better assessment."
    ],
    fever: [
      "A fever typically indicates your body is fighting an infection. Keep track of your temperature and ensure you stay hydrated. If fever persists beyond 3 days, please consult a doctor.",
      "Fever can be caused by various infections. Combined with other symptoms you might have, I can provide a better assessment. Are you experiencing any other symptoms like cough or body pain?",
      "High fever requires medical attention. If your temperature is above 103°F (39.4°C), please seek immediate medical care."
    ],
    pain: [
      "Pain is an important symptom. Can you describe the type and location of pain? This will help me provide a more accurate assessment.",
      "The location and nature of pain can help identify the underlying cause. Is the pain sharp, dull, or throbbing? This information is valuable for diagnosis.",
      "I'm noting your pain symptom. Combined with other symptoms, this helps me understand your condition better. Please proceed with the full health assessment for accurate diagnosis."
    ],
    stomach: [
      "Stomach issues can be caused by food poisoning, infections, or digestive problems. I recommend resting and staying hydrated. Avoid heavy, spicy, or oily foods.",
      "Gastrointestinal symptoms require careful assessment. Have you consumed anything unusual recently? This might help identify the cause.",
      "Stomach and digestive problems can indicate various conditions. I recommend a thorough check-up to rule out serious causes."
    ],
    skin: [
      "Skin issues can be dermatological or allergic in nature. Uploading an image would help me provide more accurate insights into the condition.",
      "I understand you're experiencing skin-related symptoms. Could you describe the appearance? Is it red, itchy, painful, or spreading?",
      "Skin conditions can vary widely. Please provide more details about the symptoms to help me give you a better assessment."
    ],
    general: [
      "Fatigue and weakness can indicate various conditions. Combined with other symptoms, I can better assess your health. Do you have any other symptoms?",
      "Your general fatigue is noted. This combined with specific symptoms helps identify potential health issues. Let's proceed with a thorough assessment.",
      "Persistent fatigue warrants investigation. Please consider a full health check-up to identify any underlying causes."
    ],
    unknown: [
      "I'd like to better understand your symptoms. Could you provide more specific details about what you're experiencing?",
      "Please describe your symptoms in more detail. What are you feeling? Any pain, fever, cough, or other discomfort?",
      "I noticed your input didn't contain specific symptom descriptions. For better analysis, please describe your health concerns clearly."
    ]
  },
  hi: {
    respiratory: [
      "मुझे लगता है कि आपको श्वसन संबंधी लक्षण हैं। यह वायरल संक्रमण, एलर्जी या अस्थमा हो सकता है। मैं सलाह देता हूँ कि लक्षणों पर नजर रखें और यदि ये एक हफ्ते से अधिक समय तक रहें तो डॉक्टर से परामर्श लें।",
      "आपके लक्षणों के आधार पर, ऐसा लगता है कि आपको सर्दी या हल्का श्वसन संक्रमण हो सकता है। हाइड्रेटेड रहें और पर्याप्त आराम करें। यदि सांस लेने में कठिनाई हो तो तुरंत चिकित्सा सहायता लें।",
      "श्वसन समस्याएं हल्की से गंभीर हो सकती हैं। बताइए: क्या आपको इन लक्षणों के साथ बुखार भी है? इससे मैं बेहतर मूल्यांकन दे सकूंगा।"
    ],
    fever: [
      "बुखार आमतौर पर दर्शाता है कि आपका शरीर किसी संक्रमण से लड़ रहा है। अपना तापमान ट्रैक करें और सुनिश्चित करें कि आप हाइड्रेटेड रहें। यदि बुखार 3 दिन से अधिक रहे तो डॉक्टर से परामर्श लें।",
      "बुखार विभिन्न संक्रमणों के कारण हो सकता है। अन्य लक्षणों के साथ, मैं बेहतर मूल्यांकन दे सकता हूँ। क्या आपको खांसी या शरीर दर्द जैसे अन्य लक्षण भी हैं?",
      "उच्च बुखार को चिकित्सा ध्यान की आवश्यकता है। यदि आपका तापमान 39.4°C से अधिक है तो तुरंत चिकित्सा सहायता लें।"
    ],
    pain: [
      "दर्द एक महत्वपूर्ण लक्षण है। दर्द के प्रकार और स्थान का वर्णन कर सकते हैं? यह मुझे अधिक सटीक मूल्यांकन देने में मदद करेगा।",
      "दर्द की स्थिति और प्रकृति अंतर्निहित कारण की पहचान करने में मदद करते हैं। क्या दर्द तीव्र, सुस्त या धड़कनपूर्ण है? यह जानकारी निदान के लिए मूल्यवान है।",
      "मैं आपके दर्द के लक्षण को नोट कर रहा हूँ। अन्य लक्षणों के साथ, यह मुझे आपकी स्थिति को बेहतर समझने में मदद करता है। सटीक निदान के लिए कृपया पूरी स्वास्थ्य जांच करवाएं।"
    ],
    stomach: [
      "पेट की समस्याएं खाद्य विषाक्तता, संक्रमण या पाचन समस्याओं के कारण हो सकती हैं। मैं आराम करने और हाइड्रेटेड रहने की सलाह देता हूँ। भारी, मसालेदार या तैलीय खाद्य पदार्थ से बचें।",
      "पाचन संबंधी लक्षणों के लिए सावधानीपूर्वक मूल्यांकन की आवश्यकता है। क्या आपने हाल ही में कुछ असामान्य खाया है? यह कारण की पहचान करने में मदद कर सकता है।",
      "पेट और पाचन समस्याएं विभिन्न स्थितियों का संकेत दे सकती हैं। मैं गंभीर कारणों को बाहर करने के लिए पूरी जांच की सलाह देता हूँ।"
    ],
    skin: [
      "त्वचा की समस्याएं त्वचीय या एलर्जी संबंधी हो सकती हैं। एक चित्र अपलोड करने से मुझे स्थिति के बारे में अधिक सटीक जानकारी मिलेगी।",
      "मैं समझता हूँ कि आपको त्वचा संबंधी लक्षण हैं। आप उपस्थिति का वर्णन कर सकते हैं? क्या यह लाल, खुजलीदार, दर्दनाक या फैल रहा है?",
      "त्वचा की स्थितियां बहुत भिन्न हो सकती हैं। बेहतर मूल्यांकन देने के लिए कृपया लक्षणों के बारे में अधिक विवरण प्रदान करें।"
    ],
    general: [
      "थकान और कमजोरी विभिन्न स्थितियों का संकेत दे सकते हैं। अन्य लक्षणों के साथ, मैं आपके स्वास्थ्य का बेहतर मूल्यांकन कर सकता हूँ। क्या आपको कोई अन्य लक्षण हैं?",
      "आपकी सामान्य थकान नोट की गई है। यह विशिष्ट लक्षणों के साथ संभावित स्वास्थ्य समस्याओं की पहचान करने में मदद करता है। चलिए पूरी जांच करते हैं।",
      "लगातार थकान की जांच की आवश्यकता है। कृपया किसी भी अंतर्निहित कारण की पहचान के लिए पूरी स्वास्थ्य जांच करवाने पर विचार करें।"
    ],
    unknown: [
      "मैं आपके लक्षणों को बेहतर तरीके से समझना चाहता हूँ। क्या आप जो अनुभव कर रहे हैं उसके बारे में अधिक विशिष्ट विवरण प्रदान कर सकते हैं?",
      "कृपया अपने लक्षणों का अधिक विवरण से वर्णन करें। आप क्या महसूस कर रहे हैं? कोई दर्द, बुखार, खांसी, या अन्य परेशानी?",
      "मुझे लगा कि आपके इनपुट में विशिष्ट लक्षण विवरण नहीं हैं। बेहतर विश्लेषण के लिए, कृपया अपनी स्वास्थ्य समस्याओं का स्पष्ट रूप से वर्णन करें।"
    ]
  },
  ta: {
    respiratory: [
      "நீங்கள் சுவாසக் கோளாறை அनுபவிக்கிறீர்கள் என்று நான் உணர்கிறேன். இது ভাইরাল தொற்று, ஒவ்வாமை அல்லது ஆஸ்துமா ஆக இருக்கலாம். உங்கள் அறிகுறிகளைக் கண்காணிக்க நான் பரிந்துரைக்கிறேன்.",
      "உங்கள் அறிகுறிகளின் அடிப்படையில், உங்களுக்கு சளி அல்லது லேசான சுவாச தொற்று இருக்கலாம். நீர் பருக மற்றும் போதுமான ஓய்வு எடுக்கவும்.",
      "சுவாச சிக்கல்கள் லேசு முதல் கடுமையாக இருக்கலாம். இந்த அறிகுறிகளுடன் உங்களுக்கு காய்ச்சல் இருக்கிறதா?"
    ],
    fever: [
      "காய்ச்சல் பொதுவாக உங்கள் உடல் ஒரு தொற்றை எதிர்த்து போரிடுகிறது என்பதைக் குறிக்கிறது. உங்கள் வெப்பநிலையைக் கண்காணிக்கவும் மற்றும் நீர் பருக உறுதி செய்யவும்.",
      "காய்ச்சல் பல்வேறு தொற்றுநோய்களால் ஏற்படலாம். வேறு அறிகுறிகளுடன், நான் சிறந்த மதிப்பீடு கொடுக்கலாம்.",
      "அதிக காய்ச்சலுக்கு மருத்துவ கவனிப்பு தேவை. உங்கள் வெப்பநிலை 39.4°C ஐ விட அதிகமாக இருந்தால், உடனடியாக மருத்துவ பராமரிப்பை பெறவும்."
    ],
    pain: [
      "வலி என்பது ஒரு முக்கியமான அறிகுறி. வலির வகை மற்றும் இருப்பிடத்தை விவரிக்க முடியுமா?",
      "வலியின் இடம் மற்றும் தன்மை அடிப்படை காரணத்தை அடையாளம் காண உதவ முடியும்.",
      "நான் உங்கள் வலி அறிகுறிகளை குறிப்பிடுகிறேன். சிறந்த நির்ণயத்திற்கு பூரண சுகாதார சரிபார்ப்பை தொடரவும்."
    ],
    stomach: [
      "வயிற்றுப் பிரச்சனைகள் உணவு விষம், தொற்று அல்லது செரிமான சிக்கல்களால் ஏற்படலாம்.",
      "செரிமான சம்பந்தப்பட்ட அறிகுறிகளுக்கு கவனமான மதிப்பீடு தேவை.",
      "வயிற்று மற்றும் செரிமான பிரச்சனைகள் பல்வேறு நிலைமைகளைக் குறிக்கலாம்."
    ],
    skin: [
      "தோல் சிக்கல்கள் தோல் சம்பந்தப்பட்ட அல்லது ஒவ்வாமை தன்மையுடையதாக இருக்கலாம். ஒரு படத்தை பதிவேற்றுவது எனக்கு மேலும் துல்லியமான நுண்ணறிவை வழங்கும்.",
      "நீங்கள் தோல் சம்பந்தப்பட்ட அறிகுறிகளை அனுபவிக்கிறீர்கள் என்பதை நான் புரிந்துகொள்கிறேன்.",
      "தோல் நிলைமைகள் பல்வேறு வகைகளாக இருக்கலாம்."
    ],
    general: [
      "சோர்வு மற்றும் பலவீனம் பல்வேறு நிலைமைகளைக் குறிக்கலாம்.",
      "உங்கள் பொதுவான சோர்வு குறிப்பிடப்பட்டுள்ளது.",
      "நீடித்த சோர்வுக்கு விசாரணை தேவை."
    ],
    unknown: [
      "உங்கள் அறிகுறிகளை நான் சிறந்தாக புரிந்துகொள்ள விரும்புகிறேன்.",
      "உங்கள் அறிகுறிகளை மேலும் விவரிக்கவும்.",
      "உங்கள் உள்ளீட்டில் குறிப்பிட்ட அறிகுறி விவரணைகள் இல்லை என்று மुझे தோன்றியது."
    ]
  },
  te: {
    respiratory: [
      "మీరు శ్వాస సంబంధిత సమస్యలను అనుభవిస్తున్నారని నేను గుర్తించాను. ఇది వైరల్ సంక్రమణ, అలర్జీ లేదా ఆస్థమా కావచ్చు.",
      "మీ లక్షణాల ఆధారంగా, మీకు జలుబు లేదా నెమ్మదిగా శ్వాస సంక్రమణ ఉండొచ్చు.",
      "శ్వాస సమస్యలు తేలికపాటా నుండి తీవ్రమైనవి కావచ్చు."
    ],
    fever: [
      "జ్వరం సాధారణంగా మీ శరీరం సంక్రమణకు వ్యతిరేకంగా పోరాడుతున్నట్లు సూచిస్తుంది.",
      "జ్వరం వివిధ సంక్రమణల నుండి చేపట్టవచ్చు.",
      "అధిక జ్వరానికి వైద్యుక సహాయం అవసరం."
    ],
    pain: [
      "నొప్పి ఒక ముఖ్యమైన లక్షణం. నొప్పి యొక్క ఆకారం మరియు స్థానాన్ని వర్ణించగలరా?",
      "నొప్పి యొక్క ప్రకృతి అంతర్లీన కారణాన్ని గుర్తించడంలో సహాయపడుతుంది.",
      "నేను మీ నొప్పి లక్షణాలను గుర్తించాను."
    ],
    stomach: [
      "కడుపు సమస్యలు ఆహార విషం, సంక్రమణ లేదా జీర్ణక్రియ సమస్యల నుండి సంభవించవచ్చు.",
      "జీర్ణక సంబంధిత లక్షణాలకు జాగ్రత్త మూల్యాంకనం అవసరం.",
      "కడుపు మరియు జీర్ణక సమస్యలు వివిధ పరిస్థితులను సూచించవచ్చు."
    ],
    skin: [
      "చర్మ సమస్యలు చర్మ సంబంధిత లేదా అలర్జీ స్వభావం కలిగి ఉండవచ్చు.",
      "చిత్రాన్ని అపלోడ్ చేయడం నాకు మరింత ఖచ్చితమైన అంతర్దృష్టిని ఇస్తుంది.",
      "చర్మ పరిస్థితులు విస్తృతంగా మారవచ్చు."
    ],
    general: [
      "అలసట మరియు బలహీనత వివిధ పరిస్థితులను సూచించవచ్చు.",
      "మీ సాధారణ అలసట గుర్తించబడింది.",
      "నిరంతర అలసట విచారణ కోసం కాలం."
    ],
    unknown: [
      "మీ లక్షణాలను నేను మెరుగ్గా అర్థం చేసుకోవాలనుకుంటున్నాను.",
      "మీ లక్షణాలను మరింత వివరించండి.",
      "మీ ఇన్‌పుట్‌లో నిర్దిష్ట లక్షణ వివరణలు లేవని నేను గమనించాను."
    ]
  },
  bn: {
    respiratory: [
      "আমি দেখছি আপনি শ্বাসযন্ত্রের সমস্যা অনুভব করছেন। এটি ভাইরাল সংক্রমণ, অ্যালার্জি বা হাঁপানি হতে পারে।",
      "আপনার লক্ষণের উপর ভিত্তি করে, এটি সর্দি বা হালকা শ্বাসযন্ত্রের সংক্রমণ হতে পারে।",
      "শ্বাসযন্ত্রের সমস্যাগুলি হালকা থেকে গুরুতর পর্যন্ত হতে পারে।"
    ],
    fever: [
      "জ্বর সাধারণত নির্দেশ করে যে আপনার শরীর একটি সংক্রমণের বিরুদ্ধে লড়াই করছে।",
      "জ্বর বিভিন্ন সংক্রমণের কারণে হতে পারে।",
      "উচ্চ জ্বরের জন্য চিকিৎসা মনোযোগ প্রয়োজন।"
    ],
    pain: [
      "ব্যথা একটি গুরুত্বপূর্ণ লক্ষণ। আপনি ব্যথার ধরন এবং অবস্থান বর্ণনা করতে পারেন?",
      "ব্যথার অবস্থান এবং প্রকৃতি অন্তর্নিহিত কারণ সনাক্ত করতে সাহায্য করতে পারে।",
      "আমি আপনার ব্যথার লক্ষণ নোট করছি।"
    ],
    stomach: [
      "পেটের সমস্যাগুলি খাদ্য বিষক্ত, সংক্রমণ বা পাচন সমস্যার কারণে হতে পারে।",
      "পাচনজনিত লক্ষণগুলির জন্য সাবধানে মূল্যায়ন প্রয়োজন।",
      "পেট এবং হজম সংক্রান্ত সমস্যাগুলি বিভিন্ন অবস্থা নির্দেশ করতে পারে।"
    ],
    skin: [
      "ত্বকের সমস্যাগুলি চর্মরোগ বা অ্যালার্জি প্রকৃতির হতে পারে।",
      "একটি চিত্র আপলোড করা আমাকে আরও সঠিক অন্তর্দৃষ্টি দেবে।",
      "ত্বকের অবস্থা ব্যাপকভাবে পরিবর্তিত হতে পারে।"
    ],
    general: [
      "ক্লান্তি এবং দুর্বলতা বিভিন্ন অবস্থা নির্দেশ করতে পারে।",
      "আপনার সাধারণ ক্লান্তি নোট করা হয়েছে।",
      "ক্রমাগত ক্লান্তির অনুসন্ধান প্রয়োজন।"
    ],
    unknown: [
      "আমি আপনার লক্ষণগুলি আরও ভালভাবে বুঝতে চাই।",
      "আপনার লক্ষণগুলি আরও বিশদভাবে বর্ণনা করুন।",
      "আমি লক্ষ্য করেছি যে আপনার ইনপুট নির্দিষ্ট লক্ষণের বিবরণ রয়েছে না।"
    ]
  },
  mr: [
    "मला असे दिसते की तुम्हाला श्वसन संबंधित समस्या आहे.",
    "तुमचे तापमान मॉनिटर करा.",
    "तुमचा दर्द महत्वाचा लक्षण आहे.",
    "पोटाची समस्या वेगवेगळ्या कारणांमुळे होऊ शकते.",
    "त्वचेच्या समस्यांबद्दल अधिक माहिती द्या.",
    "थकवा विविध स्थिती दर्शवू शकतो.",
    "तुमची स्थिती अधिक चांगल्या प्रकारे समजण्यासाठी.",
    "तुमचे लक्षण अधिक विशिष्टपणे वर्णन करा."
  ],
  kn: [
    "ನೀವು ಶ್ವಸನ ಸಮಸ್ಯೆಗಳನ್ನು ಹೊಂದಿದ್ದೀರಿ ಎಂದು ನೋಡುತ್ತಿದ್ದೆ.",
    "ನಿಮ್ಮ ತಾಪಮಾನವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ.",
    "ನಿಮ್ಮ ನೋವು ಒಂದು ಮುಖ್ಯ ಲಕ್ಷಣ.",
    "ಅನೇಕ ರೋಗಗಳಿಂದ ಉದರದ ಸಮಸ್ಯೆಗಳು ಉದ್ಭವಿಸಬಹುದು.",
    "ಚರ್ಮದ ಸಮಸ್ಯೆಗಳ ಕುರಿತು ಹೆಚ್ಚಿನ ವಿವರ ನೀಡಿ.",
    "ಥಕವು ವಿವಿಧ ಸ್ಥಿತಿಗಳನ್ನು ಸೂಚಿಸಿರಬಹುದು.",
    "ನಿಮ್ಮ ಸ್ಥಿತಿಯನ್ನು ಚೆನ್ನಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು.",
    "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ಹೆಚ್ಚು ನಿರ್ದಿಷ್ಟವಾಗಿ ವರ್ಣಿಸಿ."
  ],
  es: [
    "Veo que experimentas síntomas respiratorios.",
    "Monitorea tu temperatura.",
    "El dolor es un síntoma importante.",
    "Los problemas estomacales pueden tener varias causas.",
    "Proporciona más detalles sobre problemas de piel.",
    "La fatiga puede indicar varias condiciones.",
    "Para comprender mejor tu condición.",
    "Describe tus síntomas con más detalle."
  ],
  fr: [
    "Je vois que vous avez des symptômes respiratoires.",
    "Surveillez votre température.",
    "La douleur est un symptôme important.",
    "Les problèmes d'estomac peuvent avoir plusieurs causes.",
    "Fournissez plus de détails sur les problèmes de peau.",
    "La fatigue peut indiquer plusieurs conditions.",
    "Pour mieux comprendre votre état.",
    "Décrivez vos symptômes plus en détail."
  ]
};

export const generateAIResponse = (userInput: string, language: SupportedLanguage | string): string => {
  // Handle empty or very short input
  if (!userInput || userInput.trim().length < 3) {
    const emptyResponses: Record<string, string[]> = {
      en: ["Please describe your symptoms so I can help you better.", "What health concerns are you experiencing today?"],
      hi: ["कृपया अपने लक्षणों का वर्णन करें ताकि मैं आपकी बेहतर सहायता कर सकूं।", "आप आज क्या स्वास्थ्य संबंधी समस्याएं अनुभव कर रहे हैं?"],
      ta: ["உங்கள் அறிகுறிகளை விளக்கவும்.", "இன்று நீங்கள் என்ன சுகாதார பிரச்சனைகளை அனுபவிக்கிறீர்கள்?"],
      te: ["మీ లక్షణాలను వివరించండి.", "ఈ రోజు మీరు ఏ ఆరోగ్య సమస్యలను ఎదుర్కొంటున్నారు?"],
      bn: ["আপনার উপসর্গগুলি বর্ণনা করুন।", "আপনি আজ কী স্বাস্থ্য সমস্যা অনুভব করছেন?"],
      mr: ["कृपया आपल्या लक्षणांचे वर्णन करा।", "आज आप कोणत्या आरोग्य समस्यांना सामोरे जात आहात?"],
      kn: ["ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ।", "ಇಂದು ನೀವು ಯಾವ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳನ್ನು ಎದುರಿಸುತ್ತಿದ್ದೀರಿ?"],
      es: ["Describe tus síntomas.", "¿Qué problemas de salud experimentas hoy?"],
      fr: ["Décrivez vos symptômes.", "Quels problèmes de santé avez-vous aujourd'hui?"]
    };
    const resolvedLang = language in emptyResponses ? language : "en";
    const responses = emptyResponses[resolvedLang as keyof typeof emptyResponses] || emptyResponses["en"];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  const resolvedLanguage = (language in SYMPTOM_RESPONSES ? language : "en") as SupportedLanguage;
  const categories = getSymptomCategory(userInput);
  const category = categories[0] || "unknown";

  const categoryResponses = SYMPTOM_RESPONSES[resolvedLanguage][category] || SYMPTOM_RESPONSES[resolvedLanguage]["unknown"];
  const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];

  return randomResponse;
};

export const getConditionLabel = (language: SupportedLanguage | string, level: "mild" | "moderate" | "severe") => {
  const labelMap: Record<SupportedLanguage, Record<typeof level, string>> = {
    en: { mild: "Mild", moderate: "Moderate", severe: "Severe" },
    hi: { mild: "हल्का", moderate: "मध्यम", severe: "गंभीर" },
    ta: { mild: "லேசான", moderate: "மிதமான", severe: "கடுமையான" },
    te: { mild: "తేలికపాటి", moderate: "మధ్యమ", severe: "తీవ్రమైన" },
    bn: { mild: "মৃদু", moderate: "মধ্যম", severe: "তীব্র" },
    mr: { mild: "सौम्य", moderate: "मध्यम", severe: "गंभीर" },
    kn: { mild: "ಸೌಮ್ಯ", moderate: "ಮಧ್ಯಮ", severe: "ತೀವ್ರ" },
    es: { mild: "Leve", moderate: "Moderado", severe: "Severo" },
    fr: { mild: "Léger", moderate: "Modéré", severe: "Sévère" },
  };

  const resolvedLanguage = (language in labelMap ? language : FALLBACK_LANGUAGE) as SupportedLanguage;
  return labelMap[resolvedLanguage][level];
};
