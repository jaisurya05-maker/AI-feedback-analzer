const express =
  require("express");

const router =
  express.Router();

const {
  getReportsAnalytics
} = require(
  "../controllers/reportController"
);

router.get(
  "/analytics",
  getReportsAnalytics
);

module.exports =
  router;