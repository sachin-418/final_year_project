import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoUri = process.env.MONGODB_URI;
const args = process.argv.slice(2);

if (!mongoUri) {
  throw new Error("MONGODB_URI is not configured in .env");
}

const userSchema = new mongoose.Schema({
  role: { type: String, enum: ["patient", "doctor"], required: true },
  phone: { type: String, required: true },
  phoneNormalized: { type: String, required: true, unique: true },
  name: { type: String, default: null },
  doctorType: { type: String, default: null },
  passwordHash: { type: String, default: null },
  location: { type: String, default: null },
  lat: { type: Number, default: null },
  lng: { type: Number, default: null },
  profilePic: { type: String, default: null },
  bio: { type: String, default: null },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

const normalizePhone = (phone) => String(phone ?? "").replace(/[^\d]/g, "");

async function resetDoctorPassword() {
  const phone = args[0];
  const newPassword = args[1];

  if (!phone || !newPassword) {
    console.error("Usage: node reset_doctor_password.js <phone> <newPassword>");
    console.error("Example: node reset_doctor_password.js +919876543210 newPassword123");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");

    const phoneNormalized = normalizePhone(phone);
    const user = await User.findOne({ role: "doctor", phoneNormalized });

    if (!user) {
      console.error(`Doctor with phone ${phone} not found`);
      process.exit(1);
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);
    user.passwordHash = passwordHash;
    await user.save();

    console.log(`Password reset successfully for doctor: ${user.name} (${phone})`);

    await mongoose.connection.close();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

resetDoctorPassword();
