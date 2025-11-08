import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/user.js";
import Employer from "../models/employer.js";
import Talent from "../models/talent.js";
import { AppError } from "../utils/app-error.js";
import { catchAsync } from "../utils/catch-async.js";
import sendEmail from "../services/email.js";

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

export const register = catchAsync(async (req, res, next) => {
  const { fullName, email, password, location, role, phone, skills, experience, industry } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError("User already exists with this email", 400));
  }

  // Create new user
  const newUser = await User.create({
    fullName,
    email,
    password,
    location,
    role,
    phone,
  });

  // Create talent profile if role is talent
  if (role === 'talent') {
    const talentProfile = await Talent.create({
      userId: newUser._id,
      skills: skills || [],
      experience: experience || 0,
      availability: 'Immediate',
      screeningStatus: 'Pending',
      isReadyToWork: true
    });
    
    // Link talent profile to user
    newUser.talentProfile = talentProfile._id;
    await newUser.save({ validateBeforeSave: false });
  }

  // Create employer profile if role is employer
  if (role === 'employer') {
    const employerProfile = await Employer.create({
      userId: newUser._id,
      industry: industry || 'Other',
      hiringPreferences: {
        skills: [],
        locationPreference: 'Remote'
      }
    });
    
    // Link employer profile to user
    newUser.employerProfile = employerProfile._id;
    await newUser.save({ validateBeforeSave: false });
  }

  // Generate email verification token
  const verificationToken = newUser.createVerificationToken();
  await newUser.save({ validateBeforeSave: false });

  // Send verification email
  try {
    const verificationURL = `http://localhost:5173/verify-email/${verificationToken}`;
    
    const emailOptions = {
      to: newUser.email,
      subject: "Verify Your Email - Talent Glow",
      message: `
        Hello ${newUser.fullName},

        Thank you for registering. Please verify your email by clicking the link below:
        ${verificationURL}

        If you did not register, please ignore this email.

        Best regards,
        Talent Glow Team
      `,
    };

    await sendEmail(
      emailOptions.to,
      emailOptions.subject,
      emailOptions.message
    );

    res.status(201).json({
      status: "success",
      message: "User created successfully! Please check your email to verify your account.",
      data: {
        user: {
          id: newUser._id,
          fullName: newUser.fullName,
          email: newUser.email,
          role: newUser.role,
        },
      },
    });
  } catch (error) {
    // If email fails, still create user but mark as unverified
    newUser.emailVerificationToken = undefined;
    newUser.emailVerificationExpires = undefined;
    await newUser.save({ validateBeforeSave: false });

    return next(
      new AppError(
        "There was an error sending the verification email. Please try again later!",
        500
      )
    );
  }
});

export const verifyEmail = catchAsync(async (req, res, next) => {
  // Get token from URL params
  const { token } = req.params;

  if (!token) {
    return next(new AppError("Verification token is missing", 400));
  }

  // Hash the token to compare with stored hash
  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  // Find user with this token and check if it's not expired
  const user = await User.findOne({
    emailVerificationToken: hashedToken,
    emailVerificationExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError("Invalid or expired verification token", 400));
  }

  // Mark user as verified
  user.isVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
  await user.save({ validateBeforeSave: false });

  res.status(200).json({
    status: "success",
    message: "Email verified successfully!",
  });
});

export const verifyEmailToken = catchAsync(async (req, res, next) => {
  const { token } = req.params;

  if (!token) {
    return next(new AppError("Verification token is missing", 400));
  }

  // Hash the token to compare with stored hash
  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  // Find user with this token and check if it's not expired
  const user = await User.findOne({
    emailVerificationToken: hashedToken,
    emailVerificationExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError("Invalid or expired verification token", 400));
  }

  // Mark user as verified
  user.isVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;
  await user.save({ validateBeforeSave: false });

  // Create and send token for automatic login
  createSendToken(user, 200, res);
});

export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // Check if email and password exist
  if (!email || !password) {
    return next(new AppError('Please provide email and password', 400));
  }

  // Check if user exists && password is correct
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.correctPassword(password, user.password))) {
    return next(new AppError('Incorrect email or password', 401));
  }

  // Check if user is verified
  if (!user.isVerified) {
    // Generate new verification token and send email
    const verificationToken = user.createVerificationToken();
    await user.save({ validateBeforeSave: false });

    const verificationURL = `http://localhost:5173/verify-email/${verificationToken}`;

    try {
      const emailOptions = {
        to: user.email,
        subject: "Verify Your Email - Talent Glow",
        message: `
          Hello ${user.fullName},

          Please verify your email by clicking the link below:
          ${verificationURL}

          If you did not request this, please ignore this email.

          Best regards,
          Talent Glow Team
        `,
      };

      await sendEmail(
        emailOptions.to,
        emailOptions.subject,
        emailOptions.message
      );
    } catch (error) {
      console.error('Email sending failed:', error);
    }

    // Return the verification link in the response
    return res.status(401).json({
      status: "error",
      message: "Please check your email and click the verification link before logging in. A new verification email has been sent.",
      verificationLink: verificationURL
    });
  }

  // If everything ok, send token to client
  const token = signToken(user._id);

  // Remove password from output
  user.password = undefined;

  res.status(200).json({
    status: 'success',
    token,
    data: {
      user,
    },
  });
});

export const forgotPassword = catchAsync(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return next(new AppError("There is no user with that email address.", 404));
  }

  const resetToken = user.createPasswordResetToken();
  await user.save({ validateBeforeSave: false });

  try {
    const resetURL = `${req.protocol}://${req.get(
      "host"
    )}/api/v1/auth/reset-password/${resetToken}`;
    const emailOptions = {
      to: user.email,
      subject: "Password Reset Request",
      message: `
        Hello ${user.fullName},
        You requested a password reset. Please click the link below to reset your password:
        ${resetURL}
        If you did not request this, please ignore this email. Your password will remain unchanged.
        Best regards, Talent Glow Team
      `,
    };

    await sendEmail(
      emailOptions.to,
      emailOptions.subject,
      emailOptions.message
    );

    res.status(200).json({
      status: "success",
      message: "Password reset token sent to email!",
    });
  } catch (error) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });

    return next(
      new AppError(
        "There was an error sending the email. Try again later!",
        500
      )
    );
  }
});

export const resetPassword = catchAsync(async (req, res, next) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new AppError("Token is invalid or has expired", 400));
  }

  user.password = req.body.password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();
  createSendToken(user, 200, res);
});

export const generateVerificationCode = catchAsync(async (req, res, next) => {
  const { email } = req.body;

  if (!email) {
    return next(new AppError('Email is required', 400));
  }

  // Find user by email
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Generate 6-digit verification code
  const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Save verification code to user
  user.verificationCode = verificationCode;
  user.verificationCodeExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
  await user.save();

  // Send verification code via email
  try {
    await sendVerificationEmail(user.email, verificationCode);
  } catch (error) {
    console.error('Email sending failed:', error);
    // Continue even if email fails - code is still saved
  }

  res.status(200).json({
    status: 'success',
    message: 'Verification code generated successfully',
    verificationCode: verificationCode // Return the code for UI display
  });
});

export const verifyCode = catchAsync(async (req, res, next) => {
  const { email, verificationCode } = req.body;

  const user = await User.findOne({ 
    email,
    verificationCode,
    verificationCodeExpires: { $gt: Date.now() }
  });

  if (!user) {
    return next(new AppError("Invalid or expired verification code", 400));
  }

  // Mark user as verified
  user.isVerified = true;
  user.verificationCode = undefined;
  user.verificationCodeExpires = undefined;
  await user.save();

  // Create and send token
  createSendToken(user, 200, res);
});

export const resendVerificationCode = catchAsync(async (req, res, next) => {
  const { email } = req.body;
  
  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError("User not found", 404));
  }

  const verificationCode = user.createVerificationCode();
  await user.save({ validateBeforeSave: false });

  try {
    const emailOptions = {
      to: user.email,
      subject: "New Verification Code",
      message: `
        Hello ${user.fullName},

        Your new verification code is: ${verificationCode}

        This code will expire in 10 minutes.

        If you didn't request this code, please ignore this email.

        Best regards,
        Talent Glow Team
      `,
    };

    await sendEmail(
      emailOptions.to,
      emailOptions.subject,
      emailOptions.message
    );

    res.status(200).json({
      status: "success",
      message: "New verification code sent to your email!",
    });
  } catch (error) {
    user.verificationCode = undefined;
    user.verificationCodeExpires = undefined;
    await user.save({ validateBeforeSave: false });

    return next(
      new AppError(
        "There was an error sending the verification code. Try again later!",
        500
      )
    );
  }
});


