const express = require("express");
const router = express.Router();

const investorController = require("../controllers/investor.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

router.post(
  "/preferences",
  auth,
  role("INVESTOR"),
  investorController.savePreferences
);

router.get(
  "/preferences",
  auth,
  role("INVESTOR"),
  investorController.getMyPreferences
);

module.exports = router;
