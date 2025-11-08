import jwt from "jsonwebtoken";
import { promisify } from "util";
import { AppError } from "../utils/app-error.js";
import { catchAsync } from "../utils/catch-async.js";
import User from "../models/user.js";

export const protect = catchAsync(async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(
      new AppError("You are not logged in! Please log in to get access.", 401)
    );
  }

  try {
    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
    const currentUser = await User.findById(decoded.id)
      .populate('employerProfile')
      .populate('talentProfile');
    if (!currentUser) {
      return next(
        new AppError("The user belonging to this token no longer exists.", 401)
      );
    }
    if (currentUser.changedPasswordAfter(decoded.iat)) {
      return next(
        new AppError("User recently changed password! Please log in again.", 401)
      );
    }
    console.log('Current user in protect middleware:', {
      id: currentUser._id,
      role: currentUser.role,
      employerProfile: currentUser.employerProfile,
      employerProfileId: currentUser.employerProfile?._id
    });
    req.user = currentUser;
    next();
  } catch (err) {
    return next(new AppError("Invalid or malformed token. Please log in again.", 401));
  }
});

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("You do not have permission to perform this action", 403)
      );
    }

    next();
  };
};

export const restrictToinstanceOwnerOrAdmin = (Model, ownerField = "userId") => {
  return async (req, res, next) => {
    if (["PATCH", "DELETE"].includes(req.method)) {
      const doc = await Model.findById(req.params.id);
      if (!doc) {
        return next(new AppError("No Document Found with this ID", 404));
      }

      console.log('Authorization check:', {
        method: req.method,
        ownerField,
        docId: doc._id,
        docOwnerField: doc[ownerField],
        userRole: req.user.role,
        userEmployerProfile: req.user.employerProfile,
        userEmployerProfileType: typeof req.user.employerProfile,
        docOwnerFieldType: typeof doc[ownerField],
        isAdmin: req.user.role === "admin",
        isOwner: String(doc[ownerField]) === String(req.user.employerProfile)
      });

      if (ownerField === "employerId") {
        const userEmployerId = req.user.employerProfile?._id || req.user.employerProfile;
        const jobEmployerId = doc[ownerField];
        
        console.log('Job authorization details:', {
          userEmployerId,
          jobEmployerId,
          userEmployerIdType: typeof userEmployerId,
          jobEmployerIdType: typeof jobEmployerId,
          userEmployerIdString: String(userEmployerId),
          jobEmployerIdString: String(jobEmployerId),
          isMatch: String(userEmployerId) === String(jobEmployerId)
        });
        
        if (
          req.user.role !== "admin" &&
          String(userEmployerId) !== String(jobEmployerId)
        ) {
          return next(new AppError("Not authorized to modify this resource", 403));
        }
      } else {
        if (
          req.user.role !== "admin" &&
          String(doc[ownerField]) !== String(req.user[ownerField] || req.user.employerProfile || req.user.id)
        ) {
          return next(new AppError("Not authorized to modify this resource", 403));
        }
      }
    }
    next();
  };
};


