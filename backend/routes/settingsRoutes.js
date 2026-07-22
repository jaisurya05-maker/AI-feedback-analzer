const express = require("express");

const router = express.Router();

const Settings =
require("../models/Settings");

router.get("/", async (req, res) => {

  try {

    let settings =
      await Settings.findOne();

    if (!settings) {

      settings =
        await Settings.create({
          fullName: "John Doe",
          email: "john@gmail.com",
          organization: "Feedback Analyzer",
          role: "Admin",
          bio: ""
        });

    }

    res.json(settings);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.put("/", async (req, res) => {

  try {

    let settings =
      await Settings.findOne();

    settings =
      await Settings.findByIdAndUpdate(
        settings._id,
        req.body,
        {
          new: true
        }
      );

    res.json(settings);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;