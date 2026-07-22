const Feedback = require("../models/Feedback");
const analyzeSentiment = require("../utils/sentimentAnalyzer");

const submitFeedback = async (req, res) => {
  try {
    const { employeeName, department, rating, message } = req.body;

    const sentiment = analyzeSentiment(message);

    const feedback = await Feedback.create({
      employeeName,
      department,
      rating,
      message,
      sentiment,
    });

    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  submitFeedback,
  getAllFeedback,
};
