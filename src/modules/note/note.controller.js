import { Router } from "express";
import {
  addNote,
  aggregate,
  deleteAllNote,
  deleteOneNote,
  findAndReplace,
  getNotesWithUser,
  getOneNote,
  getQueryNote,
  retrieveAllData,
  updataAllTitle,
  updateNote,
} from "./note.service.js";
const router = Router();
// 1. Create a Single Note (Get the id for the logged-in user (userId) from the token not the body) (send the tokenintheheaders)
router.post("/addNote", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];

  const result = await addNote(req.body, token);
  return res.status(201).json({ message: "Done adding notes", result });
});
// 2. Update a single Note by its id and return the updated note. (Only the owner of the note can make this operation)
// (Get the id for the logged-in user (userId) from the token not the body)
router.patch("/updateNote/:noteId", async (req, res) => {
  const token = req.headers.authorization.split(" ")[1];
  const noteId = req.params.noteId;

  const result = await updateNote(req.body, noteId, token);
  return res.status(201).json({ message: "Done updating notes", result });
});

// 3. Replace the entire note document with the new data provided in the request body. (Only the owner of the notecanmake this operation) (Get the id for the logged-in user (userId) from the token not the body)
router.put("/replace/:noteId", async (req, res, next) => {
  const inputs = req.body;
  const noteId = req.params.noteId;
  const token = req.headers.authorization.split(" ")[1];
  const result = await findAndReplace({ inputs, token, noteId });
  return res.status(201).json({ message: "Done replacing notes", result });
});
// 4. Updates the title of all notes created by a logged-in user.) (Get the new Title from the body) (Get the id for the
// logged-in user (userId) from the token not the body)
router.patch("/notes/all", async (req, res, next) => {
  const inputs = req.body;
  const token = req.headers.authorization.split(" ")[1];
  const result = await updataAllTitle(inputs, token);
  return res
    .status(200)
    .json({ message: " note updated successfully", result });
});
// 5. Delete a single Note by its id and return the deleted note. (Only the owner of the note can make this operation)
// (Get the id for the logged-in user from the token not the body
router.delete("/delete/:noteId", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const noteId = req.params.noteId;
  const result = await deleteOneNote(token, noteId);
  return res.status(200).json({ message: "note delete successfully", result });
});
// 6. Retrieve a paginated list of notes for the logged-in user, sorted by “createdAt”in descending order. (Get page andlimit from query parameters) (Get the id for the logged-in user (userId) from the token not the body) (sendthetoken in the headers)
router.get("/notes/paginate", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const page = Number(req.query.page);
  const limit = Number(req.query.limit);
  const result = await retrieveAllData({ token, page, limit });
  return res.status(200).json({ message: "done", result });
});
// 7. Get a note by its id. (Only the owner of the note can make this operation) (Get the id for the logged-in user (userId)from the token not the body)
router.get("/get/:noteId", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const noteId = req.params.noteId;
  const result = await getOneNote(token, noteId);
  return res.status(200).json({ message: "done", result });
});
// 8. Get a note for logged-in user by its content. (Get the id for the logged-in user (userId) from the token not the body)
router.get("/notes", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const content = req.query;
  const result = await getQueryNote(token, content);
  return res.status(200).json({ message: "done", result });
});
// 9. Retrieves all notes for the logged-in user with user information, selecting only the “title, userId and createdAt”
// from the note and the “email” from the user. (Get the id for the logged-in user (userId) from the token not thebody)
router.get("/note-with-user", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const result = await getNotesWithUser(token);
  return res.status(200).json({ message: "done", result });
});
// 10. Using aggregation, retrieves all notes for the logged-in user with user information (name and email) and allowsearching notes by the title
router.get("/aggregate", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const { title } = req.query;
  const result = await aggregate({ token, title });
  return res.status(200).json({ result });
});
//11. Delete all notes for the logged-in user. (Get the id for the logged-in user (userId) from the token not the body)
router.delete("/notes/delete", async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];
  const result = await deleteAllNote(token);
  return res.status(200).json({ message: "delete successfully" });
});

export default router;
