import mongoose from "mongoose";

// Define the Comment schema
const commentSchema = new mongoose.Schema(
  {
    // Which ticket this comment belongs to
    ticket: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ticket",
      required: true,
    },

    // Who wrote this comment (customer or agent)
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Actual message
    message: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const Comment = mongoose.Model("Comment", commentSchema);
export default Comment;
