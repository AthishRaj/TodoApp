const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Enter Task"],
    },
    isDone: {
      type: Boolean,
      default: false,
    },
    user:{
      type: String,
      default: "Unknown"
    },
    user_id:{
      type: String,
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Todo", todoSchema);
