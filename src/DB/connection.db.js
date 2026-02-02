import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";

export const authenticateDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log("server connected successfully🚀");
  } catch (error) {
    console.log("failed to connect server❌");
  }
};
