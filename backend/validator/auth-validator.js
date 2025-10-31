const { z } = require("zod");

const SignUpSchema = z.object({
  username: z
    .string({ required_error: "Username is required" })
    .trim()
    .min(3, { message: "Username must be at least 3 characters long" })
    .max(255, { message: "Username must be at most 255 characters long" }),

  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .min(3, { message: "Email must be at least 3 characters long" })
    .max(255, { message: "Email must be at most 255 characters long" })
    .email({ message: "Invalid email address", tldWhitelist: ["com", "net"] }),

  phone: z
    .string({ required_error: "Phone is required" })
    .trim()
    .min(10, { message: "Phone must be at least 10 characters long" })
    .max(15, { message: "Phone must be at most 15 characters long" })
    .regex(/^\d+$/, { message: "Phone must contain only digits" }),

  password: z
    .string({ required_error: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(255, { message: "Password must be at most 255 characters long" }),
});

// login 
const LoginSchema = z.object({
    email: z
    .string({ required_error: "Email is required" })
    .trim()
    .min(3, { message: "Email must be at least 3 characters long" })
    .max(255, { message: "Email must be at most 255 characters long" })
    .email({ message: "Invalid email address", tldWhitelist: ["com", "net"] }),

  password: z
    .string({ required_error: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(255, { message: "Password must be at most 255 characters long" }),
});


module.exports = { SignUpSchema, LoginSchema };



// const { z } = require("zod");

// const SignUpSchema = z.object({
//   username: z
//     .string({ required_error: "Username is required" })
//     .trim()
//     .min(3, { message: "Username must be at least 3 characters long" })
//     .max(255, { message: "Username must be at most 255 characters long" })
//     .regex(/^[a-zA-Z0-9_]+$/, {
//       message: "Username must contain only letters, numbers, or underscores",
//     }),

//   email: z
//     .string({ required_error: "Email is required" })
//     .trim()
//     // simple regex for validating most common email formats
//     .regex(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, {
//       message: "Invalid email address format",
//     }),

//   phone: z
//     .string({ required_error: "Phone number is required" })
//     .trim()
//     .regex(/^\+?[0-9]{10,15}$/, {
//       message:
//         "Phone number must contain only digits and can include an optional '+' sign (10–15 digits)",
//     }),

//   password: z
//     .string({ required_error: "Password is required" })
//     .min(6, { message: "Password must be at least 6 characters long" })
//     .max(255, { message: "Password must be at most 255 characters long" })
//     // regex: at least 1 lowercase, 1 uppercase, 1 number, and 1 special char
//     .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/, {
//       message:
//         "Password must include at least one uppercase letter, one lowercase letter, one number, and one special character",
//     }),
// });

// module.exports = { SignUpSchema };
