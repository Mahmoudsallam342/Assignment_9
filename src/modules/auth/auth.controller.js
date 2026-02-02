import { Router } from "express";
import {
  deleteData,
  getUser,
  login,
  signup,
  updateData,
} from "./auth.service.js";
const router = Router();
// 1. Signup (make sure that the email does not exist before) (Don’t forget to hash the password and encrypt the phone).
router.post("/signup", async (req, res, next) => {
  const result = await signup(req.body);
  return res.status(201).json({ message: "Done signup", result });
});

// 2. Create an API for authenticating users (Login) and return a JSON Web Token (JWT) that contains the userId and will expire
// after “1 hour”.
router.post("/login", async (req, res) => {
  const result = await login(req.body);

  return res.status(201).json({ message: "Done login", result });
});
// 3. Update logged-in user information (Except Password). (If user want to update the email, check the newemail
// doesn’t exist before. (Get the id for the logged-in user (userId) from the token not the body) (send the tokenintheheaders)
router.patch("/update", async (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  console.log({ token });

  const result = await updateData(req.body, token);
  return res.status(201).json({ message: "Done updating data", result });
});
// 4. Delete logged-in user. (Get the id for the logged-in user (userId) from the token not the body) (send the tokeninthe headers)
router.delete("/delete", async (req, res) => {
  //   const { token } = req.headers.value;
  const token = req.headers.authorization.split(" ")[1];
  console.log({ token });

  const result = await deleteData(token);
  return res.status(200).json({ message: "Done deleting user", result });
});
// 5. Get logged-in user data by his ID. (Get the id for the logged-in user (userId) from the token not the body) (sendthetoken in the headers)
router.get("/getUser", async (req, res) => {
  //   const { token } = req.headers.value;
  const token = req.headers.authorization.split(" ")[1];
  console.log({ token });

  const result = await getUser(token);
  return res.status(200).json({ message: "Done", result });
});
export default router;
