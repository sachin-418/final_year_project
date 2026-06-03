import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongoUri = process.env.MONGODB_URI;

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

async function deleteAllDoctors() {
  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");

    const result = await User.deleteMany({ role: "doctor" });
    console.log(`Deleted ${result.deletedCount} doctor(s)`);

    await mongoose.connection.close();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

deleteAllDoctors();
