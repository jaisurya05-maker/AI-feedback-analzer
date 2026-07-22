const User = require("../models/User");
const Feedback = require("../models/Feedback");

const getUsers = async (
  req,
  res
) => {

  try {

    const users =
      await User.find();

    const usersWithFeedbacks =
      await Promise.all(

        users.map(
          async (user) => {

            const feedbackCount =
              await Feedback.countDocuments({

                username:
                  user.name

              });

            return {

              ...user._doc,

              feedbackCount

            };

          }
        )
      );

    res.json(
      usersWithFeedbacks
    );

  } catch (error) {

    res.status(500).json({

      message:
        error.message

    });

  }

};

module.exports = {
  getUsers
};