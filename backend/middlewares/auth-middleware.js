const jwt = require("jsonwebtoken");
const User = require("../models/user-model");

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header("Authorization");

    // Check if token is provided
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized User, Token Not Found" });
    }

    // Clean the token by removing 'Bearer'
    const jwtToken = token.replace("Bearer", "").trim();

    // Verify the token
    const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET);

    // Find the user in the database using the decoded token data
    const userData = await User.findOne({ email: decoded.email }).select({
      password: 0,
    });

    if (!userData) {
      return res
        .status(404)
        .json({ message: `User with email ${decoded.email} not found` });
    }

    // Attach user data and token to the request object
    req.user = userData;
    req.token = jwtToken;
    req.userID = userData._id;

    // Proceed to the next middleware or controller
    next();
  } catch (error) {
    next({ status: 400, message: error.message });
  }
};

module.exports = authMiddleware;