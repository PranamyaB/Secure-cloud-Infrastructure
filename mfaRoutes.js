const express = require("express");
const {
  generateMfaSecret,
  verifyMfaCode
} = require("../controllers/userController");

const router = express.Router();

router.post("/generate", generateMfaSecret);
router.post("/verify", verifyMfaCode);

module.exports = router;
