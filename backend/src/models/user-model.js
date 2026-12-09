import mongoose from "mongoose";

const transformDoc = (doc, ret) => {
  delete ret.passwordHash;
  delete ret.__v;
  return ret;
};

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    passwordHash: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true,
    toJSON: { transform: transformDoc },
    toObject: { transform: transformDoc }
  }
);

export default mongoose.model("User", userSchema, "users");