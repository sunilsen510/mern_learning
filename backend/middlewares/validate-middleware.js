// const validate = (Schema) => async (req, res, next) => {
//   try {
//     const parsedBody = Schema.parse(req.body); // Validate the request body
//     req.body = parsedBody; // Overwrite the request body with the parsed data
//     next(); // Move to the next middleware or route handler
//   } catch (error) {
//     res.status(400).json({
//       message: "Validation Failed",
//       errors: error.errors, // Detailed errors from Zod
//     });
//   }
// };

// module.exports = validate;




const validate = (Schema) => async (req, res, next) => {
  try {
    const parsedBody = Schema.parse(req.body);
    req.body = parsedBody;
    next();
  } catch (error) {
    // // Zod error format: error.errors[0].message
    // const message = error.errors?.[0]?.message || "Invalid input data.";
    next({
      status: 400,
      // message,
      message: error.errors,
    });
  }
};

module.exports = validate;