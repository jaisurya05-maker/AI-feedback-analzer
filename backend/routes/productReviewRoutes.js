
const express = require("express");

const router = express.Router();

const analyzeSentiment = require("../utils/sentimentAnalyzer");

router.post("/analyze", async (req, res) => {

  try {

    const { productName, reviews } = req.body;

    const reviewList = reviews
      .split("\n")
      .filter((review) => review.trim() !== "");

    const analyzedReviews = reviewList.map((review) => ({
      review,
      sentiment: analyzeSentiment(review),
    }));

    const positive = analyzedReviews.filter(
      (r) => r.sentiment === "positive"
    ).length;

    const neutral = analyzedReviews.filter(
      (r) => r.sentiment === "neutral"
    ).length;

    const negative = analyzedReviews.filter(
      (r) => r.sentiment === "negative"
    ).length;

    res.json({
      productName,
      totalReviews: analyzedReviews.length,
      positive,
      neutral,
      negative,
      reviews: analyzedReviews,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;

