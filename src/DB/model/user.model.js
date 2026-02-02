import mongoose, { Schema } from "mongoose";
import { fieldEncryption } from "mongoose-field-encryption";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    age: {
      type: Number,
      min: [18, "age must be more than 18"],
      max: [60, "age must be less than 60"],
    },
  },
  { strict: true },
);
userSchema.plugin(fieldEncryption, {
  fields: ["phone"],
  secret: process.env.ENCRYPTION_KEY,
});
export const UserModel = new mongoose.model("user", userSchema);
