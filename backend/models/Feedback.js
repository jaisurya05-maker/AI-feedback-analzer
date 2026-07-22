const mongoose =
  require("mongoose");

const feedbackSchema =
  new mongoose.Schema(

    {

      username: {
        type: String,
      },

      department: {
        type: String,
      },

      subject: {
        type: String,
      },

      rating: {
        type: Number,
      },

      message: {
        type: String,
      },

      sentiment: {
        type: String,
      }

    },

    {
      timestamps: true
    }

  );

module.exports =
  mongoose.model(
    "Feedback",
    feedbackSchema
  );