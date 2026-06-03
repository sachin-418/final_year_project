import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Stethoscope, Phone, Lock, CheckCircle } from "lucide-react";
import { resetDoctorPassword, sendDoctorResetOtp, verifyDoctorResetOtp } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { toIndianPhoneNumber } from "@/lib/phone";

export default function ResetDoctorPassword() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [verificationToken, setVerificationToken] = useState("");

  const handleSendOtp = async () => {
    if (!phone) {
      toast({ title: "Error", description: "Please enter phone number" });
      return;
    }
    setLoading(true);
    try {
      const result = await sendDoctorResetOtp(toIndianPhoneNumber(phone));

      if (result.error) {
        toast({ title: "Error", description: result.error });
        return;
      }

      toast({ title: "Success", description: "OTP sent to your phone" });
      setStep(2);
    } catch {
      toast({ title: "Error", description: "Failed to send OTP" });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) {
      toast({ title: "Error", description: "Please enter OTP" });
      return;
    }
    setLoading(true);
    try {
      const result = await verifyDoctorResetOtp(toIndianPhoneNumber(phone), otp);

      if (result.error || !result.verificationToken) {
        toast({ title: "Error", description: result.error ?? "Invalid OTP" });
        return;
      }

      setVerificationToken(result.verificationToken);
      toast({ title: "Success", description: "OTP verified" });
      setStep(3);
    } catch {
      toast({ title: "Error", description: "Invalid OTP" });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      toast({ title: "Error", description: "Please fill in all password fields" });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Error", description: "Passwords do not match" });
      return;
    }
    if (newPassword.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters" });
      return;
    }
    setLoading(true);
    try {
      await resetDoctorPassword(verificationToken, newPassword);
      toast({ title: "Success", description: "Password reset successfully" });
      navigate("/login/doctor");
    } catch {
      toast({ title: "Error", description: "Failed to reset password" });
    } finally {
      setLoading(false);
    }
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
            Reset Doctor Password
          </h2>
          <p className="text-center text-gray-600 text-sm mb-8">
            {step === 1 && "Enter your phone number"}
            {step === 2 && "Enter the OTP sent to your phone"}
            {step === 3 && "Set your new password"}
          </p>

          <div className="space-y-4">
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-10"
                    type="tel"
                  />
                </div>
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
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </Button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="New password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    type="password"
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    type="password"
                    className="pl-10"
                  />
                </div>
                <Button
                  onClick={handleResetPassword}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {loading ? "Resetting..." : "Reset Password"}
                </Button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2 text-green-600 text-sm">
                <CheckCircle className="w-4 h-4" />
                <span>Step {step} of 3</span>
              </motion.div>
            )}
          </div>

          <Button
            variant="ghost"
            onClick={() => navigate("/login/doctor")}
            className="w-full mt-4"
          >
            ← Back to doctor login
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
