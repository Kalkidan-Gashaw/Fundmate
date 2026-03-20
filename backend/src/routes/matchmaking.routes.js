const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const matchmakingController = require("../controllers/matchmaking.controller");

router.get(
  "/",
  auth,
  role("INVESTOR"),
  matchmakingController.getMatches
);

module.exports = router;
