const Profile = require("../models/profileModel.js");
const catchAsyncError = require("../middleware/catchAsyncError.js");
const ErrorHandler = require("../utils/errorHandler.js");

// ````````````````````Get All Users Profiles````````````````````````````````
exports.getAllProfiles = catchAsyncError(async (req, res, next) => {
  const profiles = await Profile.find().select("-password");

  if (!profiles || profiles.length === 0) {
    return next(new ErrorHandler("No profiles found", 404));
  }

  return res.status(200).json({
    success: true,
    profiles,
  });
});

// ````````````````````Admin dashboard details````````````````````````````````
exports.dashboardDetails = catchAsyncError(async (req, res, next) => {
  const user = await Profile.findById(req.user.id);
  const profile = await Profile.findOne({ user: req.user.id });

  const totalUsers = await Profile.aggregate([
    { $count: "total" }
  ]);
  
//   const usersByGender = await Profile.aggregate([
//     {
//       $group: {
//         _id: "$gender",
//         count: { $sum: 1 }
//       }
//     }
//   ]);

  return res.status(200).json({
    success: true,
    user,
    profile,
    stats: {
      totalUsers: totalUsers[0]?.total || 0,
    }
  });
});

// ````````````````````get single user details````````````````````````````````
exports.getSingleProfile = catchAsyncError(async (req, res, next) => {
  const userId = req.params.id;

  const profile = await Profile.findById(userId).select("-password");

  if (!profile) {
    return next(new ErrorHandler("User profile not found", 404));
  }

  return res.status(200).json({
    success: true,
    profile,
  });
  });