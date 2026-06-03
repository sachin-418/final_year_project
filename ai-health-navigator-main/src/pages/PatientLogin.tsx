import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, LogIn, Phone, UserRound } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { loginPatient } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { translate } from "@/lib/i18n";

export default function PatientLogin() {
  const navigate = useNavigate();
  const { setRole, setPatientProfile, setIsLoggedIn, setShowSplash, language } = useAppContext();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.phone) {
      setError(translate(language, "enterDetails"));
      return;
    }

    setLoading(true);
    setError("");

    const result = await loginPatient(form.name.trim(), form.phone.trim());

    setLoading(false);

    if (result.error || !result.data?.patientProfile) {
      const message = result.error ?? translate(language, "login");
      setError(message);
      toast({ title: translate(language, "login"), description: message });
      return;
    }

    setRole("patient");
    setPatientProfile(result.data.patientProfile);
    setIsLoggedIn(true);
    setShowSplash(true);
    toast({ title: translate(language, "welcomeBack"), description: "Patient login successful." });
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative glass-card w-full max-w-md p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
            <LogIn className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{translate(language, "patientLogin")}</h2>
            <p className="text-sm text-muted-foreground">{translate(language, "useSameDetails")}</p>
          </div>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="relative">
            <UserRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={translate(language, "fullName")}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="tel"
              placeholder={translate(language, "phoneNumber")}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            disabled={loading}
            className="w-full gradient-primary text-primary-foreground py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
          >
            {loading ? translate(language, "loggingIn") : translate(language, "login")} <ArrowRight className="h-4 w-4" />
          </motion.button>
        </form>

        <p className="mt-4 text-center text-sm text-muted-foreground">
          {translate(language, "needAccount")}{" "}
          <Link to="/signup/patient" className="font-semibold text-primary hover:underline">
            {translate(language, "signUpHere")}
          </Link>
        </p>

        <button onClick={() => navigate("/")} className="mt-4 w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          {translate(language, "backToRoleSelection")}
        </button>
      </motion.div>
    </div>
  );
}
