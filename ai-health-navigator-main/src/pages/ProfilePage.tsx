import { useAppContext } from "@/context/AppContext";
import { motion } from "framer-motion";
import { User, MapPin, Briefcase, Phone as PhoneIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import { translate } from "@/lib/i18n";

export default function ProfilePage() {
  const { role, patientProfile, doctorProfile, language } = useAppContext();

  const profile = role === "doctor" ? doctorProfile : patientProfile;

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 max-w-lg">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 text-center">
            <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground mb-2">{translate(language, "welcomeBack")}</h2>
            <p className="text-sm text-muted-foreground">Your profile is not loaded yet. Please log in again or complete signup to view it here.</p>
          </motion.div>
        </div>
      </div>
    );
  }

  const isDoctor = role === "doctor";
  const title = isDoctor ? "Doctor Profile" : "Patient Profile";
  const phoneLabel = isDoctor ? "Phone" : "Phone";
  const nameValue = profile.name || profile.phone;
  const extraRows = isDoctor
    ? [
        { icon: Briefcase, label: "Specialty", value: doctorProfile?.doctorType || "General Physician" },
        { icon: MapPin, label: "Location", value: doctorProfile?.location || "Not provided" },
      ]
    : [
        { icon: User, label: "Age", value: `${patientProfile?.age || "N/A"} years` },
        { icon: Briefcase, label: "Occupation", value: patientProfile?.occupation || "Not provided" },
        { icon: MapPin, label: "Location", value: patientProfile?.location || "Not provided" },
      ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-lg">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 text-center">
          <div className="mx-auto mb-4 h-24 w-24 rounded-full overflow-hidden bg-muted border-4 border-primary/20">
            {profile.profilePic ? (
              <img src={profile.profilePic} alt="Profile" className="h-full w-full object-cover" />
            ) : (
              <div className="h-full w-full flex items-center justify-center">
                <User className="h-10 w-10 text-muted-foreground" />
              </div>
            )}
          </div>
          <h2 className="text-xl font-bold text-foreground mb-1">{nameValue}</h2>
          <p className="text-sm text-muted-foreground mb-6">{title}</p>

          <div className="space-y-3 text-left">
            {[
              { icon: PhoneIcon, label: phoneLabel, value: profile.phone },
              ...extraRows,
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                <item.icon className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
