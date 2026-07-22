const Feedback =
  require("../models/Feedback");

const User =
  require("../models/User");

const getDashboardStats =
async (req, res) => {

  try {

    const feedbacks =
      await Feedback.find();

    const totalFeedback =
      feedbacks.length;

    const positiveReviews =
      feedbacks.filter(
        (f) =>
          f.sentiment
            ?.toLowerCase()
            .trim() ===
          "positive"
      ).length;

    const neutralReviews =
      feedbacks.filter(
        (f) =>
          f.sentiment
            ?.toLowerCase()
            .trim() ===
          "neutral"
      ).length;

    const negativeReviews =
      feedbacks.filter(
        (f) =>
          f.sentiment
            ?.toLowerCase()
            .trim() ===
          "negative"
      ).length;

    const activeUsers =
      await User.countDocuments();

    const satisfactionScore =
      totalFeedback > 0
        ? (
            (
              positiveReviews * 5 +
              neutralReviews * 3 +
              negativeReviews * 1
            ) / totalFeedback
          ).toFixed(1)
        : 0;

    res.json({

      totalFeedback,

      positiveReviews,

      neutralReviews,

      negativeReviews,

      satisfactionScore,

      activeUsers

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        error.message

    });

  }

};

module.exports = {
  getDashboardStats
};