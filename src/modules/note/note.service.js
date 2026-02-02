import jwt from "jsonwebtoken";
import { NoteModel } from "../../DB/model/note.model.js";

export const addNote = async (inputs, token) => {
  const { title, content } = inputs;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const note = await NoteModel.create({
    title,
    content,
    userId,
  });

  return note;
};
export const updateNote = async (inputs, noteId, token) => {
  const note = await NoteModel.findById(noteId);
  if (!note) {
    throw new Error("noteId not found", { cause: { status: 400 } });
  }
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }

  const result = await NoteModel.findByIdAndUpdate(
    noteId,
    { $set: inputs },
    { new: true, runValidators: true },
  );

  return result;
};
export const findAndReplace = async ({ inputs, token, noteId }) => {
  const note = await NoteModel.findById(noteId);
  if (!note) {
    throw new Error("noteId not found", { cause: { status: 400 } });
  }
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const result = await NoteModel.findOneAndReplace(
    { _id: noteId },
    { ...inputs, userId },
    { new: true, runValidators: true },
  );
  return result;
};
export const updataAllTitle = async (inputs, token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const notes = await NoteModel.find({ userId });
  if (!notes) {
    throw new Error("Note Not Found for this user", {
      cause: { status: 400 },
    });
  }
  const result = await NoteModel.updateMany(
    { userId: userId },
    { $set: { title: inputs.title }, $currentDate: { updatedAt: true } },
  );
  return result;
};
export const deleteOneNote = async (token, noteId) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const note = await NoteModel.findById(noteId);
  if (!note) {
    throw new Error("NoteId Not Found", { cause: { status: 404 } });
  }

  const result = await NoteModel.findByIdAndDelete(noteId);
  return result;
};
export const retrieveAllData = async ({ token, page, limit }) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const skip = (page - 1) * limit;
  const user = await NoteModel.find({})
    .sort({ createdAt: 1 })
    .skip(skip)
    .limit(limit);
  return user;
};
export const getOneNote = async (token, noteId) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const note = await NoteModel.findById(noteId);
  if (!note) {
    throw new Error("NoteId Not Found", { cause: { status: 404 } });
  }

  const result = await NoteModel.findById(noteId);
  return result;
};
export const getQueryNote = async (token, inputs) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const note = await NoteModel.findOne({ content: inputs.content });
  if (!note) {
    throw new Error("content Not Found", { cause: { status: 404 } });
  }

  return note;
};

export const getNotesWithUser = async (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const user = await NoteModel.find({ userId })
    .select("title userId createdAt")
    .populate({
      path: "userId",
      select: "email -_id",
    })
    .lean({});
  return user;
};
export const aggregate = async ({ token, title }) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const notes = await NoteModel.aggregate(
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        ...(title ? { title: { $regex: title, $options: "i" } } : {}),
      },
    },
    [
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "userInfo",
        },
      },
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          updatedAt: 1,
          "userInfo.name": 1,
          "userInfo.email": 1,
        },
      },
    ],
  );

  return notes;
};
export const deleteAllNote = async (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const userId = decoded.userId;
  if (!userId) {
    throw new Error("user not found", { cause: { status: 404 } });
  }
  const user = await NoteModel.deleteMany({ userId });
  return user;
};
