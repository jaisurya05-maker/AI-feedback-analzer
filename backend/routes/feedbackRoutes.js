const express = require("express");

const router = express.Router();

const Feedback = require("../models/Feedback");

router.post("/", async (req, res) => {

  try {

    const feedback =
      await Feedback.create(req.body);

    res.json(feedback);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

router.get("/", async (req, res) => {

  try {

    const feedbacks =
      await Feedback.find();

    res.json(feedbacks);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;