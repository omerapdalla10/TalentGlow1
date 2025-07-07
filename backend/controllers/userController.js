import User from '../models/user.js';
import { catchAsync } from '../utils/catch-async.js';
import * as factory from './handlerFactory.js';
import { AppError } from '../utils/app-error.js';

export const getUsers = factory.getAll(User);
export const getUser = factory.getOne(User);
export const updateUser = factory.updateOne(User);
export const deleteUser = factory.deleteOne(User);

export const getCurrentUser = catchAsync(async (req, res, next) => {
  const currentUser = await User.findById(req.user.id)
    .select("-password")
    .populate('employerProfile')
    .populate('talentProfile');
    
  if (!currentUser) {
    return next(new AppError("No user found with that ID", 404));
  }
  
  console.log('Current user data:', currentUser);
  
  res.status(200).json({
    status: "success",
    data: {
      currentUser,
    },
  });
});

export const updateMe = catchAsync(async (req, res, next) => {
  // Create error if user POSTs password data
  if (req.body.password || req.body.passwordConfirm) {
    return next(
      new AppError(
        'This route is not for password updates. Please use /update-my-password.',
        400
      )
    );
  }

  // Filtered out unwanted fields names that are not allowed to be updated
  const filteredBody = {};
  Object.keys(req.body).forEach(key => {
    if (['fullName', 'email', 'location', 'phone', 'companyLogo'].includes(key)) {
      filteredBody[key] = req.body[key];
    }
  });

  // 3) Update user document
  const updatedUser = await User.findByIdAndUpdate(req.user.id, filteredBody, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    status: 'success',
    data: {
      user: updatedUser,
    },
  });
});

export const updatePassword = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user.id).select("+password");

  if (!(await user.correctPassword(req.body.currentPassword, user.password))) {
    return next(new AppError("Your current password is wrong.", 401));
  }

  if(req.body.currentPassword === req.body.newPassword){
    return next(new AppError("Your new password is similiar to your current password.", 400));
  }

  user.password = req.body.newPassword;
  await user.save();
  user.password = undefined;
  createSendToken(user, 200, res);
});