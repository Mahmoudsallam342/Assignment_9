import { BASE_URL, NODE_ENV, port } from "../config/config.service.js";
import { authenticateDB } from "./DB/connection.db.js";
import { authRouter } from "./modules/index.js";
import express from "express";
import { noteRouter } from "./modules/note/index.js";

async function bootstrap() {
  //url
  console.log(`=============users============`);
  console.log(`📩 signup to UserModel URL("${BASE_URL}/auth/signup")`);
  console.log(`✍️ login to UserModel URL("${BASE_URL}/auth/login")`);
  console.log(`📢 update UserModel URL("${BASE_URL}/auth/update")`);
  console.log(`🧹 delete user URL("${BASE_URL}/auth/delete")`);
  console.log(`🚩 get user URL("${BASE_URL}/auth/getUser")`);
  console.log(`=============notes============`);
  console.log(`➕ adding notes URL("${BASE_URL}/note/addNote")`);
  console.log(`📢 update notes URL("${BASE_URL}/note/updateNote")`);
  console.log(`📢 replace notes URL("${BASE_URL}/note/replace")`);
  console.log(`📢 update title notes URL("${BASE_URL}/note/notes/all")`);
  console.log(`📢 delete notes URL("${BASE_URL}/note/delete")`);
  console.log(`📢 paginate notes URL("${BASE_URL}/note/notes/paginate")`);
  console.log(`📢 get note URL("${BASE_URL}/note/get")`);
  console.log(`📢 get notee URL("${BASE_URL}/note/notes")`);
  console.log(`📢 get note with user URL("${BASE_URL}/note/note-with-user")`);
  console.log(`📢 aggregate URL("${BASE_URL}/note/aggregate")`);
  console.log(`📢 delete URL("${BASE_URL}/note/notes/delete")`);

  const app = express();
  //convert buffer data
  app.use(express.json());
  //db
  await authenticateDB();

  //application routing
  app.get("/", (req, res) => res.send("Hello World!"));
  app.use("/auth", authRouter);
  app.use("/note", noteRouter);

  //invalid routing
  app.use("{/*dummy}", (req, res) => {
    return res.status(404).json({ message: "Invalid application routing" });
  });

  //error-handling
  app.use((error, req, res, next) => {
    const status = error.cause?.status ?? 500;
    return res.status(status).json({
      error_message:
        status == 500
          ? "something went wrong"
          : (error.message ?? "something went wrong"),
      stack: NODE_ENV == "development" ? error.stack : undefined,
    });
  });

  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
}
export default bootstrap;
