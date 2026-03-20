const express = require("express");
const router = express.Router();

const startupController = require("../controllers/startup.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

router.post(
  "/",
  auth,
  role("ENTREPRENEUR"),
  startupController.createStartup
);

router.get(
  "/mine",
  auth,
  startupController.getMyStartup
);

module.exports = router;
