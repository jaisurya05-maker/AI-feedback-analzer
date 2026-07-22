const Feedback =
  require("../models/Feedback");

const User =
  require("../models/User");

const getReportsAnalytics =
async (req, res) => {

  try {

    const feedbacks =
      await Feedback.find();

    const users =
      await User.find();

    const totalFeedback =
      feedbacks.length;

    const positiveReviews =
      feedbacks.filter(
        (f) =>
          f.sentiment ===
          "positive"
      ).length;

    const neutralReviews =
      feedbacks.filter(
        (f) =>
          f.sentiment ===
          "neutral"
      ).length;

    const negativeReviews =
      feedbacks.filter(
        (f) =>
          f.sentiment ===
          "negative"
      ).length;

    const departmentMap =
      {};

    feedbacks.forEach(
      (item) => {

        const dept =
          item.department;

        if (!dept) return;

        if (
          !departmentMap[
            dept
          ]
        ) {

          departmentMap[
            dept
          ] = {

            department:
              dept,

            positive: 0,

            neutral: 0,

            negative: 0

          };

        }

        if (
          item.sentiment ===
          "positive"
        ) {

          departmentMap[
            dept
          ].positive++;

        }

        else if (
          item.sentiment ===
          "neutral"
        ) {

          departmentMap[
            dept
          ].neutral++;

        }

        else {

          departmentMap[
            dept
          ].negative++;

        }

      }
    );

    const departmentData =
      Object.values(
        departmentMap
      );

    res.json({

      totalFeedback,

      positiveReviews,

      neutralReviews,

      negativeReviews,

      users,

      feedbacks,

      departmentData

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
  getReportsAnalytics
};