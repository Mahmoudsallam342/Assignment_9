import jwt from "jsonwebtoken";
import { UserModel } from "../../DB/model/user.model.js";
import bcrypt from "bcrypt";

export const signup = async (inputs) => {
  const { name, email, password, phone, age } = inputs;
  const saltRounds = 10;
  const hashedPass = await bcrypt.hash(password, saltRounds);
  const user = await UserModel.create({
    name,
    email,
    password: hashedPass,
    phone,
    age,
  });

  return user;
};
export const login = async (inputs) => {
  const { email, password } = inputs;
  const user = await UserModel.findOne({ email });
  if (!user) {
    throw new Error("Invalid login data");
  }
  const matchPass = await bcrypt.compare(password, user.password);
  if (!matchPass) {
    throw new Error("invalid login data");
  }
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: 60 * 60,
  });

  return token;
};
export const updateData = async (inputs, token) => {
  const { name, email, age } = inputs;

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found");
  }
  const findEmail = await UserModel.findOne({ email, _id: { $ne: userId } });
  if (findEmail) {
    throw new Error("Email exists");
  }
  const result = await UserModel.findByIdAndUpdate(
    userId,
    {
      name,
      email,
      age,
    },
    { new: true },
  );
  return result;
};
export const deleteData = async (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found");
  }
  const result = await UserModel.findByIdAndDelete(userId);
  return result;
};
export const getUser = async (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;

  const result = await UserModel.findById(userId);
  return result;
};
