
const mongoose = require("mongoose");

const replySchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },

    channel: {
      type: String,
      enum: ["email", "whatsapp"],
      required: true,
    },

    status: {
      type: String,
      enum: ["sent", "failed"],
      default: "sent",
    },

    sentAt: {
      type: Date,
      default: Date.now,
    },

    providerMessageId: {
      type: String,
      default: "",
    },
  },
  { _id: true }
);

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },

    contact: {
      type: String,
      default: "",
      trim: true,
      maxlength: 20,
    },

    subject: {
      type: String,
      default: "Portfolio Inquiry",
      trim: true,
      maxlength: 150,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },

    status: {
      type: String,
      enum: ["unread", "read", "replied"],
      default: "unread",
    },

    replies: {
      type: [replySchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Message ||
  mongoose.model("Message", messageSchema);
