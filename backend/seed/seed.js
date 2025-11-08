// Seed script for User model with different roles
import mongoose from "mongoose";
import User from "../models/user.js";
import Employer from "../models/employer.js";
import Talent from "../models/talent.js";
import dotenv from "dotenv";
dotenv.config();

const users = [
  {
    fullName: "Admin User",
    email: "admin@example.com",
    password: "AdminPass123!",
    location: "Somalia",
    role: "admin",
    phone: "252611111111",
    isVerified: true
  },
  {
    fullName: "Employer User",
    email: "employer@example.com",
    password: "EmployerPass123!",
    location: "Kenya",
    role: "employer",
    phone: "254722222222",
    isVerified: true
  },
  {
    fullName: "Talent User",
    email: "talent@example.com",
    password: "TalentPass123!",
    location: "Global",
    role: "talent",
    phone: "447733333333",
    isVerified: true
  },
  {
    fullName: "Super Admin",
    email: "superadmin@example.com",
    password: "SuperAdminPass123!",
    location: "Somalia",
    role: "superadmin",
    phone: "252600000000",
    isVerified: true
  }
];

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Connected to MongoDB");

    await User.deleteMany({});
    await Employer.deleteMany({});
    await Talent.deleteMany({});
    console.log("Old users, employers, and talents removed");

    // Create users
    const [admin, employerUser, talentUser, superAdmin ] = await User.create(users);

    // Create employer profile for employer user
    const employerProfile = await Employer.create({
      userId: employerUser._id,
      industry: "Technology"
    });
    employerUser.employerProfile = employerProfile._id;
    await employerUser.save();

    // Create talent profile for talent user
    const talentProfile = await Talent.create({
      userId: talentUser._id,
      skills: ["JavaScript", "Node.js"],
      experience: 3
    });
    talentUser.talentProfile = talentProfile._id;
    await talentUser.save();

    console.log("Seed users, employerProfile, and talentProfile inserted");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedUsers();
