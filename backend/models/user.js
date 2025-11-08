import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Please provide your full name"],
      trim: true,
      minlength: 3,
      maxlength: 50,
    },
    email: {
      type: String,
      required: [true, "Please provide your email"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Please provide your location"],
      trim: true,
      enum: ["Somalia", "Kenya", "Global"],
      default: "Global",
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      minlength: 8,
      select: false,
    },
    role: {
      type: String,
      enum: ["employer", "talent", "admin", "superadmin"],
      default: "talent",
    },
    phone: String,
    companyLogo: {
      type: String,
      default: 'https://via.placeholder.com/80x80.png?text=Logo',
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    active:{
      type:Boolean,
      select:false
    },
    emailVerificationToken: String,
    emailVerificationExpires: Date,
    verificationCode: {
      type: String,
      default: null,
    },
    verificationCodeExpires: {
      type: Date,
      default: null,
    },
    employerProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employer",
    },
    talentProfile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Talent",
    },

    passwordResetToken: String,
    passwordResetExpires: Date,
    passwordChangedAt: Date,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.pre("save", function (next) {
  if (!this.isModified("password") || this.isNew) return next();

  this.passwordChangedAt = Date.now() - 1000;
  next();
});

userSchema.methods.correctPassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  if (this.passwordChangedAt) {
    const changedTimestamp = parseInt(
      this.passwordChangedAt.getTime() / 1000,
      10
    );
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

userSchema.methods.createPasswordResetToken = function () {
  const resetToken = crypto.randomBytes(32).toString("hex");

  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

userSchema.methods.createVerificationToken = function () {
  const verificationToken = crypto.randomBytes(32).toString("hex");

  this.emailVerificationToken = crypto
    .createHash("sha256")
    .update(verificationToken)
    .digest("hex");
  this.emailVerificationExpires = Date.now() + 10 * 60 * 1000; // Token valid for 10 minutes

  return verificationToken;
};

userSchema.methods.createVerificationCode = function () {
  // Generate a 6-digit verification code
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  
  this.verificationCode = code;
  this.verificationCodeExpires = Date.now() + 10 * 60 * 1000; // Code valid for 10 minutes
  
  return code;
};

userSchema.pre(/^find/,function(next){
  this.populate({
    path:'employerProfile'
  })

  next()
})

userSchema.pre(/^find/,function(next){
  this.populate({
    path:'talentProfile'
  })

  next()
})

const User = mongoose.model("User", userSchema);

export default User;
