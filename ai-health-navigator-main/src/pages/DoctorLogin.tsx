import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { INDIAN_PHONE_PREFIX, isValidIndianPhoneInput, sanitizeIndianPhoneInput, toIndianPhoneNumber } from "@/lib/phone";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Phone, Stethoscope } from "lucide-react";
import { loginDoctor } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { translate } from "@/lib/i18n";

export default function DoctorLogin() {
  const navigate = useNavigate();
  const { setRole, setDoctorProfile, setIsLoggedIn, setShowSplash, language } = useAppContext();
  const { toast } = useToast();
  const [form, setForm] = useState({ phone: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.phone || !form.password) {
      setError(translate(language, "enterPhoneAndPassword"));
      return;
    }

    if (!isValidIndianPhoneInput(form.phone)) {
      setError(translate(language, "enterTenDigitPhone"));
      return;
    }

    setLoading(true);
    setError("");

    const result = await loginDoctor(toIndianPhoneNumber(form.phone), form.password);
    setLoading(false);

    if (result.error || !result.data?.doctorProfile) {
      const message = result.error ?? "Unable to log in doctor.";
      setError(message);
      toast({ title: translate(language, "login"), description: message });
      return;
    }

    setRole("doctor");
    setDoctorProfile(result.data.doctorProfile);
    setIsLoggedIn(true);
    setShowSplash(true);
    toast({ title: translate(language, "welcomeBack"), description: "Doctor login successful." });
    navigate("/doctor/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative glass-card w-full max-w-md p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-success">
            <Stethoscope className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{translate(language, "doctorLogin")}</h2>
            <p className="text-sm text-muted-foreground">Log in with your phone number and password</p>
          </div>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <div className="flex items-center rounded-lg border border-border bg-muted/50 focus-within:ring-2 focus-within:ring-secondary/50">
              <span className="border-r border-border px-4 py-3 text-sm font-semibold text-foreground">{INDIAN_PHONE_PREFIX}</span>
              <input type="tel" inputMode="numeric" placeholder="9876543210" value={form.phone} onChange={(e) => setForm({ ...form, phone: sanitizeIndianPhoneInput(e.target.value) })}
                className="w-full bg-transparent px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none" />
            </div>
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="password" placeholder={translate(language, "password")} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50" />
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} disabled={loading}
            className="w-full gradient-success text-primary-foreground py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mt-2 disabled:opacity-70">
            {loading ? translate(language, "loggingIn") : translate(language, "login")} <ArrowRight className="h-4 w-4" />
          </motion.button>

          <button type="button" onClick={() => navigate("/reset-password/doctor")} className="text-sm text-secondary hover:underline text-center">
            {translate(language, "forgotPassword")}
          </button>
        </form>

        <button onClick={() => navigate("/")} className="mt-4 w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors">
          {translate(language, "backToRoleSelection")}
        </button>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {translate(language, "needNewAccount")}{" "}
          <Link to="/signup/doctor" className="font-semibold text-secondary hover:underline">
            {translate(language, "signUpHere")}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

