import { model, Schema, Types } from "mongoose";

const userSchema = new Schema({
  firstName: {
    type: String,
    trim: true,
    required: [true , "First Name is required"]
  },
  lastName: {
    type: String,
    trim: true,
    required: [true, 'Last Name is required'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  profileImage: {
    type: String,
    required: [true, 'Image is required'],
  },
  status: {
    type: String,
    enum: ["pending" , "approved" , "declined"],
    default: "pending"
  },
  confirmEmail: {
    type: Boolean,
    default: false
  },
  dateOfBirth: {
    type: Date
  },
  placeOfBirth: {
    type: String,
    trim: true
  },
  nationality: {
    type: String
  },
  address: {
    type: String,
    trim: true
  },

  // Contact Details
  email: {
    type: String,
    trim: true,
    lowercase: true,
    required: [true, 'Email is required'],
  },
  phone1: {
    type: String,
    trim: true
  },
  phone2: {
    type: String,
    trim: true,
  },

  // Family Details
  maritalStatus: {
    type: String
  },
  marriageDate: {
    type: Date,
  },
  children: [{
    type: Types.ObjectId,
    ref: "User"
  }],
  father: {
    type: Types.ObjectId,
    ref: "User"
  },
  mother: {
    type: Types.ObjectId,
    ref: "User"
  },
  gender: {
    type: String,
    enum: ["male","female"],
  },
  siblings: [{
    type: Types.ObjectId,
    ref: "User"
  }],
  hasSiblings: {
    type: String,
    default: 'no'
  },
  // Social Media
  facebook: {
    type: String,
    trim: true,
  },
  twitter: {
    type: String,
    trim: true,
  },
  instagram: {
    type: String,
    trim: true,
  },
  linkedin: {
    type: String,
    trim: true,
  },
  youtube: {
    type: String,
    trim: true,
  },

}, {timestamps: true });

const userModel = model("User", userSchema);
export default userModel;
