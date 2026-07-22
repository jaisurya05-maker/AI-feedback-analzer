const express = require("express");

const router = express.Router();

const User = require("../models/User");

const Feedback =
  require("../models/Feedback");

router.get("/", async (req, res) => {

  try {

    const users = await User.find();

    const feedbacks =
      await Feedback.find();

    const updatedUsers = users.map(
      (user) => {

        const count =
  feedbacks.filter(
    (f) =>

      f.username
        ?.toLowerCase()
        .trim() ===

      user.name
        ?.toLowerCase()
        .trim()

  ).length;
        return {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          department:
            user.department,
          status: user.status,
          feedbacks: count,
          joined: "2025"
        };

      }
    );

    res.json({
      stats: {
        total: users.length,
        active: users.filter(
          (u) =>
            u.status === "active"
        ).length,
        inactive: users.filter(
          (u) =>
            u.status === "inactive"
        ).length,
        admins: users.filter(
          (u) =>
            u.role === "Admin"
        ).length
      },
      users: updatedUsers
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.post(
  "/",
  async (req, res) => {

    try {

      const user =
        await User.create(
          req.body
        );

      res.json(user);

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message

      });

    }

  }
);

router.delete(
  "/:id",
  async (req, res) => {

    try {

      await User.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "User deleted"
      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message

      });

    }

  }
);

module.exports = router;