import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Navigation, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import { MOCK_HOSPITALS } from "@/store/appStore";
import { fetchNearbyDoctors, type NearbyDoctor } from "@/lib/auth";
import { translate } from "@/lib/i18n";

type ContactOption = {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  type: "doctor" | "hospital";
};

const CONTACT_COPY = {
  en: {
    title: "Connect with a Doctor",
    subtitle: "Your report is ready to share. Here are nearby doctors and hospitals you can contact.",
    condition: "Condition",
    location: "Location",
    nearbyTitle: "Nearby doctors",
    fallbackTitle: "Nearby hospitals",
    noNearby: "No nearby doctors were found, so we are showing trusted hospitals instead.",
    sendReport: "Send report",
    reportSent: "Report sent",
    reportShared: "Your details and health report have been shared with",
    backToHome: "← Back to Home",
  },
  hi: {
    title: "डॉक्टर से संपर्क करें",
    subtitle: "आपकी रिपोर्ट साझा करने के लिए तैयार है। नीचे पास के डॉक्टर और अस्पताल दिए गए हैं।",
    condition: "स्थिति",
    location: "स्थान",
    nearbyTitle: "पास के डॉक्टर",
    fallbackTitle: "पास के अस्पताल",
    noNearby: "कोई पास का डॉक्टर नहीं मिला, इसलिए विश्वसनीय अस्पताल दिखाए जा रहे हैं।",
    sendReport: "रिपोर्ट भेजें",
    reportSent: "रिपोर्ट भेजी गई",
    reportShared: "आपका विवरण और स्वास्थ्य रिपोर्ट साझा कर दी गई है",
    backToHome: "← होम पर वापस जाएं",
  },
  ta: {
    title: "மருத்துவரை தொடர்பு கொள்ளவும்",
    subtitle: "உங்கள் அறிக்கை பகிர தயாராக உள்ளது. அருகிலுள்ள மருத்துவர்கள் மற்றும் மருத்துவமனைகள் கீழே உள்ளன.",
    condition: "நிலை",
    location: "இடம்",
    nearbyTitle: "அருகிலுள்ள மருத்துவர்கள்",
    fallbackTitle: "அருகிலுள்ள மருத்துவமனைகள்",
    noNearby: "அருகிலுள்ள மருத்துவர் கிடைக்கவில்லை, அதனால் நம்பகமான மருத்துவமனைகள் காட்டப்படுகின்றன.",
    sendReport: "அறிக்கையை அனுப்பு",
    reportSent: "அறிக்கை அனுப்பப்பட்டது",
    reportShared: "உங்கள் விவரங்கள் மற்றும் சுகாதார அறிக்கை பகிரப்பட்டது",
    backToHome: "← முகப்புக்கு திரும்பு",
  },
  te: {
    title: "వైద్యుడిని సంప్రదించండి",
    subtitle: "మీ నివేదిక పంచుకోవడానికి సిద్ధంగా ఉంది. సమీప వైద్యులు మరియు ఆసుపత్రులు కింద ఉన్నాయి.",
    condition: "పరిస్థితి",
    location: "స్థానం",
    nearbyTitle: "సమీప వైద్యులు",
    fallbackTitle: "సమీప ఆసుపత్రులు",
    noNearby: "సమీప వైద్యుడు లభించలేదు, కాబట్టి నమ్మకమైన ఆసుపత్రులను చూపిస్తున్నాము.",
    sendReport: "నివేదిక పంపండి",
    reportSent: "నివేదిక పంపబడింది",
    reportShared: "మీ వివరాలు మరియు ఆరోగ్య నివేదిక పంచుకున్నారు",
    backToHome: "← హోమ్‌కు తిరిగి",
  },
  bn: {
    title: "ডাক্তারের সাথে যোগাযোগ করুন",
    subtitle: "আপনার রিপোর্ট শেয়ার করার জন্য প্রস্তুত। এখানে কাছাকাছি ডাক্তার ও হাসপাতাল দেখানো হচ্ছে।",
    condition: "অবস্থা",
    location: "অবস্থান",
    nearbyTitle: "কাছাকাছি ডাক্তার",
    fallbackTitle: "কাছাকাছি হাসপাতাল",
    noNearby: "কোনো কাছাকাছি ডাক্তার পাওয়া যায়নি, তাই নির্ভরযোগ্য হাসপাতাল দেখানো হচ্ছে।",
    sendReport: "রিপোর্ট পাঠান",
    reportSent: "রিপোর্ট পাঠানো হয়েছে",
    reportShared: "আপনার তথ্য এবং স্বাস্থ্য রিপোর্ট শেয়ার করা হয়েছে",
    backToHome: "← হোমে ফিরুন",
  },
  mr: {
    title: "डॉक्टरांशी संपर्क करा",
    subtitle: "तुमचा अहवाल शेअर करण्यासाठी तयार आहे. जवळील डॉक्टर आणि रुग्णालये खाली दिली आहेत.",
    condition: "स्थिती",
    location: "स्थान",
    nearbyTitle: "जवळचे डॉक्टर",
    fallbackTitle: "जवळची रुग्णालये",
    noNearby: "जवळचा डॉक्टर सापडला नाही, त्यामुळे विश्वासार्ह रुग्णालये दाखवत आहोत.",
    sendReport: "अहवाल पाठवा",
    reportSent: "अहवाल पाठवला",
    reportShared: "तुमचे तपशील आणि आरोग्य अहवाल शेअर केले आहेत",
    backToHome: "← होमवर परत जा",
  },
  kn: {
    title: "ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ",
    subtitle: "ನಿಮ್ಮ ವರದಿ ಹಂಚಲು ಸಿದ್ಧವಾಗಿದೆ. ಸಮೀಪದ ವೈದ್ಯರು ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳು ಇಲ್ಲಿ ಇವೆ.",
    condition: "ಸ್ಥಿತಿ",
    location: "ಸ್ಥಳ",
    nearbyTitle: "ಸಮೀಪದ ವೈದ್ಯರು",
    fallbackTitle: "ಸಮೀಪದ ಆಸ್ಪತ್ರೆಗಳು",
    noNearby: "ಸಮೀಪದ ವೈದ್ಯರು ಸಿಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ವಿಶ್ವಾಸಾರ್ಹ ಆಸ್ಪತ್ರೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.",
    sendReport: "ವರದಿ ಕಳುಹಿಸಿ",
    reportSent: "ವರದಿ ಕಳುಹಿಸಲಾಗಿದೆ",
    reportShared: "ನಿಮ್ಮ ವಿವರಗಳು ಮತ್ತು ಆರೋಗ್ಯ ವರದಿ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ",
    backToHome: "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
  },
  es: {
    title: "Conectar con un doctor",
    subtitle: "Tu informe está listo para compartir. Aquí hay doctores y hospitales cercanos.",
    condition: "Condición",
    location: "Ubicación",
    nearbyTitle: "Doctores cercanos",
    fallbackTitle: "Hospitales cercanos",
    noNearby: "No se encontraron doctores cercanos, así que mostramos hospitales de confianza.",
    sendReport: "Enviar informe",
    reportSent: "Informe enviado",
    reportShared: "Tus datos y tu informe de salud se han compartido",
    backToHome: "← Volver al inicio",
  },
  fr: {
    title: "Contacter un médecin",
    subtitle: "Votre rapport est prêt à être partagé. Voici des médecins et hôpitaux proches.",
    condition: "Condition",
    location: "Emplacement",
    nearbyTitle: "Médecins à proximité",
    fallbackTitle: "Hôpitaux à proximité",
    noNearby: "Aucun médecin à proximité n'a été trouvé, nous affichons donc des hôpitaux de confiance.",
    sendReport: "Envoyer le rapport",
    reportSent: "Rapport envoyé",
    reportShared: "Vos informations et votre rapport de santé ont été partagés",
    backToHome: "← Retour à l'accueil",
  },
} as const;

const getContactCopy = (language: string) => CONTACT_COPY[language as keyof typeof CONTACT_COPY] ?? CONTACT_COPY.en;

const toHospitalOption = (hospital: { id: string; name: string; address: string; distance: string; phone: string }): ContactOption => ({
  ...hospital,
  type: "hospital",
});

const toDoctorOption = (doctor: NearbyDoctor): ContactOption => ({
  id: doctor.id,
  name: doctor.name,
  address: [doctor.location, `(${doctor.doctorType})`].filter(Boolean).join(" "),
  distance: `${doctor.distanceKm.toFixed(1)} km`,
  phone: doctor.phone,
  type: "doctor",
});

export default function ContactDoctor() {
  const navigate = useNavigate();
  const { patientProfile, checkupResult, doctorReports, addDoctorReport, addNotification, language } = useAppContext();
  const copy = useMemo(() => getContactCopy(language), [language]);
  const [options, setOptions] = useState<ContactOption[]>(MOCK_HOSPITALS.map(toHospitalOption));
  const [loadingNearby, setLoadingNearby] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    const loadNearbyDoctors = async () => {
      if (!navigator.geolocation) {
        setOptions(MOCK_HOSPITALS.map(toHospitalOption));
        setLoadingNearby(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          const result = await fetchNearbyDoctors(latitude, longitude, 50);

          if (result.doctors && result.doctors.length > 0) {
            setOptions(result.doctors.map(toDoctorOption));
            setStatusMessage("");
          } else {
            setOptions(MOCK_HOSPITALS.map(toHospitalOption));
            setStatusMessage(copy.noNearby);
          }

          setLoadingNearby(false);
        },
        () => {
          setOptions(MOCK_HOSPITALS.map(toHospitalOption));
          setStatusMessage(copy.noNearby);
          setLoadingNearby(false);
        },
        { timeout: 8000, enableHighAccuracy: true },
      );
    };

    void loadNearbyDoctors();
  }, [copy.noNearby]);

  const handleSendReport = (option: ContactOption) => {
    if (!patientProfile || !checkupResult) return;

    const report = {
      id: `${Date.now()}-${option.id}`,
      patientName: patientProfile.phone,
      patientPhone: patientProfile.phone,
      patientAge: patientProfile.age,
      patientOccupation: patientProfile.occupation,
      patientLocation: patientProfile.location,
      checkupResult,
      date: new Date().toISOString(),
      language,
    };

    addDoctorReport(report);
    addNotification({
      id: `report-${report.id}`,
      type: "report",
      title: copy.reportSent,
      message: `${copy.reportShared} ${option.name}.`,
      data: report,
      read: false,
      timestamp: new Date(),
    });
    setSentTo(option.id);
    setStatusMessage(`${copy.reportShared} ${option.name}.`);
  };

  const nearbyHeading = options.some((option) => option.type === "doctor") ? copy.nearbyTitle : copy.fallbackTitle;
  const recentReports = doctorReports.length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-2xl font-bold text-foreground mb-2">{copy.title}</h2>
          <p className="text-muted-foreground mb-2 text-sm">
            {copy.subtitle}
          </p>
          <p className="text-xs text-muted-foreground mb-6">
            {loadingNearby ? translate(language, "fetchingAddress") : statusMessage || `${recentReports} ${translate(language, "patientReports")}`}
          </p>

          {/* Summary card */}
          <div className="glass-card p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{copy.condition}</p>
                <p className="font-semibold text-foreground">{checkupResult?.diseaseName || "N/A"}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">{copy.location}</p>
                <p className="font-semibold text-foreground">{patientProfile?.location || "N/A"}</p>
              </div>
            </div>
          </div>

          {/* Hospitals */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground mb-2">{nearbyHeading}</h3>
            {options.map((option, i) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="glass-card-hover p-5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-bold text-foreground">{option.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{option.address}</span>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm font-medium text-primary flex items-center gap-1">
                        <Navigation className="h-3 w-3" /> {option.distance}
                      </span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Phone className="h-3 w-3" /> {option.phone}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSendReport(option)}
                    disabled={sentTo === option.id}
                    className="gradient-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1 disabled:opacity-60"
                  >
                    {sentTo === option.id ? copy.reportSent : copy.sendReport} {sentTo !== option.id ? <Send className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-6">
            {statusMessage || copy.reportShared}
          </p>

          <button onClick={() => navigate("/home")}
            className="mt-6 w-full glass-card py-3 rounded-xl text-center font-medium text-foreground hover:bg-muted/50 transition-colors">
            {copy.backToHome}
          </button>
        </motion.div>
      </div>
    </div>
  );
}
