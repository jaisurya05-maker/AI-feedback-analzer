const express = require("express");

const router = express.Router();

router.get("/", async (req, res) => {

  try {

    res.json({

      stats: {
        total: 48,
        unread: 5,
        alerts: 12,
        predictions: 8
      },

      notifications: [

        {
          id: 1,
          title: "Low Satisfaction Alert",
          message:
            "Sales department satisfaction dropped below 70%",
          type: "alert",
          time: "5 minutes ago",
          read: false
        },

        {
          id: 2,
          title: "Feedback Submitted Successfully",
          message:
            "Your feedback has been analyzed and processed",
          type: "success",
          time: "1 hour ago",
          read: false
        },

        {
          id: 3,
          title: "AI Analysis Complete",
          message:
            "Product review analysis for 'Product A' is ready",
          type: "info",
          time: "2 hours ago",
          read: true
        },

        {
          id: 4,
          title: "New AI Prediction Available",
          message:
            "Department performance forecast for next quarter is ready",
          type: "prediction",
          time: "5 hours ago",
          read: true
        },

        {
          id: 5,
          title: "Weekly Report Generated",
          message:
            "Your weekly feedback report has been sent to your email",
          type: "mail",
          time: "1 day ago",
          read: true
        }

      ],

      preferences: [

        {
          title: "Email Notifications",
          description: "Receive notifications via email",
          enabled: true
        },

        {
          title: "Low Satisfaction Alerts",
          description: "Get alerted when satisfaction drops",
          enabled: true
        },

        {
          title: "AI Prediction Updates",
          description: "Receive AI prediction notifications",
          enabled: true
        },

        {
          title: "Weekly Reports",
          description: "Get weekly summary reports",
          enabled: false
        },

        {
          title: "Real-time Feedback Alerts",
          description: "Instant alerts for new feedback",
          enabled: false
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