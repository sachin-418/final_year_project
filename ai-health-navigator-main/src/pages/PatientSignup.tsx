import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Stethoscope, User, Phone, Calendar, Briefcase, MapPin } from "lucide-react";
import { sendPatientOtp, verifyPatientOtp, signUpPatient } from "@/lib/auth";
import { useAppContext } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import LocationPicker from "@/components/LocationPicker";
import { toIndianPhoneNumber } from "@/lib/phone";

export default function PatientSignup() {
  const navigate = useNavigate();
  const { setRole, setPatientProfile, setIsLoggedIn, setShowSplash, language } = useAppContext();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    occupation: "",
    location: "",
  });
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSendOtp = async () => {
    if (!formData.name || !formData.phone || !formData.age || !formData.occupation || !formData.location) {
      toast({ title: "Error", description: "Please fill in all fields" });
      return;
    }
    setLoading(true);
    const phone = toIndianPhoneNumber(formData.phone);
    const result = await sendPatientOtp(phone);
    setLoading(false);

    if (result.error) {
      toast({ title: "Error", description: result.error });
      return;
    }

    toast({ title: "Success", description: "OTP sent to your phone" });
    setStep(2);
  };

  const handleVerifyAndSignup = async () => {
    if (!otp) {
      toast({ title: "Error", description: "Please enter OTP" });
      return;
    }
    setLoading(true);
    const phone = toIndianPhoneNumber(formData.phone);
    const verificationResult = await verifyPatientOtp(phone, otp);

    if (verificationResult.error || !verificationResult.verificationToken) {
      toast({ title: "Error", description: verificationResult.error ?? "Failed to verify OTP" });
      setLoading(false);
      return;
    }

    const result = await signUpPatient({
      name: formData.name,
      phone,
      age: formData.age,
      occupation: formData.occupation,
      location: formData.location,
      verificationToken: verificationResult.verificationToken,
    });

    setLoading(false);

    if (result.error || !result.data?.patientProfile) {
      toast({ title: "Error", description: result.error ?? "Failed to create account" });
      return;
    }

    setRole("patient");
    setPatientProfile(result.data.patientProfile);
    setIsLoggedIn(true);
    setShowSplash(true);
    toast({ title: "Success", description: "Account created successfully" });
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 rounded-full p-3">
              <Stethoscope className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
            Patient Signup
          </h2>
          <p className="text-center text-gray-600 text-sm mb-8">
            Create your patient account
          </p>

          <div className="space-y-4">
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    type="tel"
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Age"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    type="number"
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Occupation"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="pl-10"
                  />
                </div>
                <LocationPicker
                  value={formData.location}
                  languageCode={language}
                  onChange={(address) => setFormData((prev) => ({ ...prev, location: address }))}
                />
                <Button
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? "Sending..." : "Send OTP"}
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Input
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  type="text"
                />
                <Button
                  onClick={handleVerifyAndSignup}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? "Signing up..." : "Verify & Signup"}
                </Button>
              </motion.div>
            )}
          </div>

          <Button
            variant="ghost"
            onClick={() => navigate("/login/patient")}
            className="w-full mt-4"
          >
            ← Back to patient login
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
