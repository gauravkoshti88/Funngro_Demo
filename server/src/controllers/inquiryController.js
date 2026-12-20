import mongoose from "mongoose";
import Inquiry from "../models/Inquiry.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";

const emailPattern = /^\S+@\S+\.\S+$/;
const allowedInterests = [
  "Content creation",
  "Brand campaigns",
  "Skill building",
  "Other"
];

export const createInquiry = asyncHandler(async (req, res) => {
  const { firstName, email, interest } = req.body;

  if (typeof firstName !== "string" || !firstName.trim()) {
    throw new ApiError(400, "Please enter your first name.");
  }

  if (typeof email !== "string" || !emailPattern.test(email.trim())) {
    throw new ApiError(400, "Please enter a valid email address.");
  }

  if (!allowedInterests.includes(interest)) {
    throw new ApiError(400, "Please select a valid area of interest.");
  }

  if (mongoose.connection.readyState !== 1) {
    throw new ApiError(503, "Database is not connected. Please try again later.");
  }

  const inquiry = await Inquiry.create({
    firstName: firstName.trim(),
    email: email.trim().toLowerCase(),
    interest
  });

  res.status(201).json({
    success: true,
    message: "Thanks! Your interest has been saved.",
    data: { id: inquiry._id }
  });
});
