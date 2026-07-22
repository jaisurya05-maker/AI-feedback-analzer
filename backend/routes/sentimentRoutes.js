const express = require("express");

const router = express.Router();

const analyzeSentiment = require("../utils/sentimentAnalyzer");

router.post("/analyze", async (req, res) => {

  try {

    const { text } = req.body;

    const sentiment = analyzeSentiment(text);

    let confidence = 94;
    let emotion = "Joy";

    if (sentiment === "negative") {
      confidence = 91;
      emotion = "Anger";
    }

    if (sentiment === "neutral") {
      confidence = 85;
      emotion = "Neutral";
    }

    res.json({

      sentiment,

      confidence,

      emotion,

      breakdown: {
        positive: sentiment === "positive" ? 78 : 20,
        neutral: sentiment === "neutral" ? 70 : 15,
        negative: sentiment === "negative" ? 65 : 7
      },

      emotions: [
        {
          name: "Joy",
          value: 42,
          color: "bg-emerald-500"
        },
        {
          name: "Trust",
          value: 28,
          color: "bg-blue-500"
        },
        {
          name: "Anticipation",
          value: 15,
          color: "bg-amber-500"
        },
        {
          name: "Surprise",
          value: 8,
          color: "bg-violet-500"
        },
        {
          name: "Sadness",
          value: 4,
          color: "bg-slate-500"
        },
        {
          name: "Anger",
          value: 3,
          color: "bg-rose-500"
        }
      ],

      sentences: [
        {
          text: text,
          sentiment,
          confidence
        }
      ]

    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;

