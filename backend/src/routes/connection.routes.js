const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");
const controller = require("../controllers/connection.controller");

router.post(
  "/request",
  auth,
  role("INVESTOR"),
  controller.sendRequest
);

router.get(
  "/incoming",
  auth,
  role("ENTREPRENEUR"),
  controller.getRequestsForEntrepreneur
);

router.post(
  "/:id/respond",
  auth,
  role("ENTREPRENEUR"),
  controller.respondToRequest
);

module.exports = router;
