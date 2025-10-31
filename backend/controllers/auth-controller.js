const User = require("../models/user-model");
const bcrypt = require("bcryptjs");

const home = async (req, res) => {
  try {
    res.send("Welcome to the home page using controller");
  } catch (error) {
    console.error(error);
  }
};

// const register = async (req, res) => {
//   try {
//     console.log(req.body);

//     const { username, email, phone, password } = req.body;

//     // Check if any field is empty
//     if (!username || !email || !phone || !password) {
//       return res.status(400).json({ message: "Please fill all the fields" });
//     }

//     // Check if the user already exists (email)
//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

    
//     // Hashing the password before creating user
//     const saltRounds = 10;
//     const hashedPassword = await bcrypt.hash(String(password), saltRounds);

//     // Create a new user
//     const user = await User.create({
//       username,
//       email,
//       phone,
//       // password,
//       password: hashedPassword,
//     });

//     res.status(201).json({ message: "User registered successfully", user });
//     console.log(user);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error. Please try again later." });
//   }
// };



// const register = async (req, res) => {
//   try {
//     const { username, email, phone, password } = req.body;

//     if (!username || !email || !phone || !password) {
//       return res.status(400).json({ message: "Please fill all the fields" });
//     }

//     const userExists = await User.findOne({ email: email });
//     if (userExists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const saltRounds = 10;
//     const hashedPassword = await bcrypt.hash(String(password), saltRounds);

//     // Create a new user
//     const user = await User.create({
//       username,
//       email,
//       phone,
//       password: hashedPassword,
//     });

//     // Generate JWT Token
//     const token = await user.generateToken();

//     res.status(201).json({
//       message: "User registered successfully",
//       createdUser: user,
//       token: token,
//       userId: user._id.toString(),
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

const register = async (req, res, next) => {
  try {
    const { username, email, phone, password } = req.body;

    if (!username || !email || !phone || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const saltRound = 10;
    const hashedPassword = await bcrypt.hash(String(password), saltRound);

    const user = await User.create({
      username,
      email,
      phone,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      createdUser: user,
      token: await user.generateToken(),
      userId: user._id.toString(),
    });
  } catch (error) {
    next(error); // Pass the error to the middleware
  }
};


// login functionality

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if any field is empty
    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }

    // Check if the user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    // Compare the password
    const isPasswordValid = await bcrypt.compare(
      String(password),
      user.password
    );
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ message: "Username or Password is Incorrect" });
    }

    // Successful login, return JWT
    res.status(200).json({
      message: "User logged in successfully",
      token: await user.generateToken(),
      userId: user._id.toString(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};


// Controller to send user data
const user = async (req, res, next) => {
  try {
    const userData = req.user;
    return res.status(200).json({
      user: userData,
      message: "User data sent successfully",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

module.exports = { home, register, login, user };

