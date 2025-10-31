require("dotenv").config();
const express = require("express");
const cors = require("cors"); // Import Cors
const app = express();
const authRoute = require("./router/auth-router");
const contactRoute = require("./router/contact-router");
const connectDB = require("./utils/db");
const errorMiddleware = require("./middlewares/error-middleware");
const serviceRoute = require('./router/service-router');
const adminRoute = require('./router/admin-router');


// CORS options for cross-origin requests
const corsOptions = {
  origin: process.env.VITE_FRONTEND_URL, // Frontend URL from .env
  optionsSuccessStatus: 200,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};

app.use(cors(corsOptions)); // Use cors with defined options

// Middleware
app.use(express.json());
app.use("/api/auth", authRoute);   // Auth routes
app.use("/api/form", contactRoute);   // Contact form routes
app.use("/api/admin", adminRoute);    // admin routes
app.use("/api/data", serviceRoute);   // service routes



app.get("/", (req, res) => {
  res.send("Hello World");
});


app.use(errorMiddleware); // Use error middleware


// Connect to the database and start the server
connectDB()
  .then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
    console.log("Database connected");
  })
  .catch((err) => {
    console.error("Database connection failed", err);
    process.exit(1);
  });