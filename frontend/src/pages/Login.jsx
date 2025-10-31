// import React from 'react';
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../store/auth";

// const Login = () => {

//   const [user, setUser] = useState({
//     username: "",
//     password: "",
//   });

//   const { saveTokenInLocalStr } = useAuth();

//   const navigate = useNavigate();

//   // let handle the input field value
//   const handleInput = (e) => {
//     let name = e.target.name;
//     let value = e.target.value;

//     setUser({
//       ...user,
//       [name]: value,
//     });
//   };

//   // let handle the form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(user),
//       });

//       if (response.ok) {
//         const responseData = await response.json();
//         console.log("after login: ", responseData);
//         // toast.success("Registration Successful");
//         saveTokenInLocalStr(responseData.token);
//         navigate("/");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };



//   return (
//     <>
//        <section>
//         <main>
//           <div className="section-registration">
//             <div className="container grid grid-two-cols">
//               <div className="registration-image reg-img">
//                 <img
//                   src="/images/design.jpg"
//                   alt="a nurse with a cute look"
//                   width="400"
//                   height="500"
//                 />
//               </div>
//               {/* our main registration code  */}
//               <div className="registration-form">
//                 <h1 className="main-heading mb-3">Login form</h1>
//                 <br />
//                 <form onSubmit={handleSubmit}>
//                   <div>
//                     <label htmlFor="email">email</label>
//                     <input
//                       type="text"
//                       name="email"
//                       value={user.email}
//                       onChange={handleInput}
//                       placeholder="email"
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="password">password</label>
//                     <input
//                       type="password"
//                       name="password"
//                       value={user.password}
//                       onChange={handleInput}
//                       placeholder="password"
//                     />
//                   </div>
//                   <br />
//                   <button type="submit" className="btn btn-submit">
//                     Login Now
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </main>
//       </section>
//     </>
//   )
// }
// export default Login;









// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../store/auth"; // for token saving

// const Login = () => {
//   // 🔹 state management
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const navigate = useNavigate();
//   const { saveTokenInLocalStr } = useAuth(); // custom auth hook

//   // 🔹 input handler
//   const handleInput = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   // 🔹 get backend URL from .env
//   const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

//   // 🔹 form submit handler
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log("Login form submitted:", formData);

//     try {
//       const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();
//       console.log("Response:", data);

//       if (response.ok) {
//         // 🔹 Save token to local storage
//         if (data.token) {
//           saveTokenInLocalStr(data.token);
//         }

//         // 🔹 Clear form
//         setFormData({ email: "", password: "" });

//         alert("Login Successful 🎉");
//         navigate("/"); // redirect after login
//       } else {
//         alert(data.message || "Login failed, please try again.");
//       }
//     } catch (error) {
//       console.error("Login Error:", error);
//       alert("Something went wrong. Check console for details.");
//     }
//   };

//   return (
//     <>
//       <section>
//         <main>
//           <div className="section-registration">
//             <div className="container grid grid-two-cols">
//               {/* 🔹 Left image section */}
//               <div className="registration-image reg-img">
//                 <img
//                   src="/images/design.jpg"
//                   alt="login design"
//                   width="400"
//                   height="500"
//                 />
//               </div>

//               {/* 🔹 Login form */}
//               <div className="registration-form">
//                 <h1 className="main-heading mb-3">Login Form</h1>
//                 <br />
//                 <form onSubmit={handleSubmit}>
//                   <div>
//                     <label htmlFor="email">Email</label>
//                     <input
//                       type="email"
//                       name="email"
//                       id="email"
//                       value={formData.email}
//                       onChange={handleInput}
//                       placeholder="Enter your email"
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="password">Password</label>
//                     <input
//                       type="password"
//                       name="password"
//                       id="password"
//                       value={formData.password}
//                       onChange={handleInput}
//                       placeholder="Enter your password"
//                       required
//                     />
//                   </div>

//                   <br />
//                   <button type="submit" className="btn btn-submit">
//                     Login Now
//                   </button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </main>
//       </section>
//     </>
//   );
// };

// export default Login;









// import React from 'react';
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../store/auth";

// const Login = () => {
//      const [user, setUser] = useState({
//     email: "",
//     password: "",
//   });

//   const { saveTokenInLocalStr } = useAuth();

//   const navigate = useNavigate();

//   // let handle the input field value
//   const handleInput = (e) => {
//     let name = e.target.name;
//     let value = e.target.value;

//     setUser({
//       ...user,
//       [name]: value,
//     });
//   };

//   // let handle the form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:3000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(user),
//       });

//       if (response.ok) {
//         const responseData = await response.json();
//         console.log("after login: ", responseData);
//         // toast.success("Registration Successful");
//         saveTokenInLocalStr(responseData.token);
//         navigate("/");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };


//   return (
//     <>
      // <section>
      //   <main>
      //     <div className="section-registration">
      //       <div className="container grid grid-two-cols">
      //         <div className="registration-image reg-img">
      //           <img
      //             src="/images/design.jpg"
      //             alt="let's fill in the login form"
      //             width="400"
      //             height="500"
      //           />
      //         </div>
      //         {/* our main registration code  */}
      //         <div className="registration-form">
      //           <h1 className="main-heading mb-3">Login form</h1>
      //           <br />
      //           <form onSubmit={handleSubmit}>
      //             <div>
      //               <label htmlFor="email">email</label>
      //               <input
      //                 type="text"
      //                 name="email"
      //                 value={user.email}
      //                 onChange={handleInput}
      //                 placeholder="email"
      //                 id="email"
      //                 autoComplete="off"
      //                 required
      //               />
      //             </div>

      //             <div>
      //               <label htmlFor="password">password</label>
      //               <input
      //                 type="password"
      //                 name="password"
      //                 value={user.password}
      //                 onChange={handleInput}
      //                 placeholder="password"
      //                 id="password"
      //                 autoComplete="off"
      //                 required
      //               />
      //             </div>
      //             <br />
      //             <button type="submit" className="btn btn-submit">
      //               Login Now
      //             </button>
      //           </form>
      //         </div>
      //       </div>
      //     </div>
      //   </main>
      // </section>
//     </>
//   )
// }

// export default Login





import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth"; // Import the custom hook to access auth context
import { toast } from "react-toastify";

const Login = () => {

  // State to manage form data
    const [formData, setFormData] = useState({
      email: "",
      password: "",
    });


  
    // // Handle input changes
    // const handleInput = (e) => {
    //   const name = e.target.name; // Name of the input field
    //   const value = e.target.value; // Value of the input field
  
    //   // Update the formData state
    //   setFormData({
    //     ...formData,
    //     [name]: value,
    //   });
    // };
  
    // // Handle form submission
    // const handleSubmit = (e) => {
    //   e.preventDefault(); // Prevent default form submission behavior
    //   console.log("Form submitted:", formData);
    //   // Here we will write logic to store data in backend
    // };
  
    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const { storeTokenInLocalStorage } = useAuth(); // Get the function to store token

  const navigate = useNavigate();

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL; // Getting the backend URL from the .env file

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    try {
      const response = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData), // Convert JS object to JSON string
      });

      

      const data = await response.json();
      console.log(data);

      // Clearing the form after submission
      if (response.ok) {
        storeTokenInLocalStorage(data.token); // Save the token in local storage
        toast.success("Login successful");     // Success message
        setFormData({
          email: "",
          password: "",
        });
        navigate("/");
        // alert("Login successful");
      } else {
        // alert("Login failed, please try again.");
        toast.error(data.message[0]?.message || "Login failed"); // Error message
      }
    } catch (error) {
      // console.error("Error:", error);
      toast.error("An error occurred. Please try again.", error);       // Error message
    }
  };


  return (
    <>
            <section>
        <main>
          <div className="section-registration">
            <div className="container grid grid-two-cols">
              <div className="registration-image reg-img">
                <img
                  src="/images/design.jpg"
                  alt="let's fill in the login form"
                  width="400"
                  height="500"
                />
              </div>
              {/* our main registration code  */}
              <div className="registration-form">
                <h1 className="main-heading mb-3">Login form</h1>
                <br />
                <form onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="email">email</label>
                    <input
                      type="text"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email"
                      id="email"
                      autoComplete="off"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="password">password</label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="password"
                      id="password"
                      autoComplete="off"
                      required
                    />
                  </div>
                  <br />
                  <button type="submit" className="btn btn-submit">
                    Login Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  )
}

export default Login;
