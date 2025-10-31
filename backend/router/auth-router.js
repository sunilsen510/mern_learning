const express = require("express");
const router = express.Router();
const { home, register, login, user } = require("../controllers/auth-controller");
const {SignUpSchema, LoginSchema } = require("../validator/auth-validator");
const validate = require("../middlewares/validate-middleware");
const authMiddleware = require("../middlewares/auth-middleware");


router.route("/").get(home);
router.route("/register").post(validate(SignUpSchema), register);  // Add validation middleware here
router.route("/login").post(validate(LoginSchema), login);

// Get User Data Route with authMiddleware protection
router.route("/user").get(authMiddleware, user);

module.exports = router;