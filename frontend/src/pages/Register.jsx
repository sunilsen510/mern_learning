// import { useState } from "react";


// const Register = () => {
//   const [user, setUser] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     password: "",
//   });

//   const handleInput = (e) => {
//     console.log(e);
//     let name = e.target.name;
//     let value = e.target.value;

//     setUser({
//       ...user,
//       [name]: value,
//     });
//   };

//   // handle form on submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log(user);


//     try {
//       const response = await fetch("http://localhost:5000/api/auth/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(user),
//       });
//       console.log("response data : ", response);

//       if (response.ok) {
//         const responseData = await response.json();
//         alert("registration successful");
//         setUser({ username: "", email: "", phone: "", password: "" });
//         console.log(responseData);
//       } else {
//         console.log("error inside response ", "error");
//       }
//     } catch (error) {
//       console.error("Error", error);
//     }
//   };

//   return (
//     <>
//       <section>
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
//                 <h1 className="main-heading mb-3">registration form</h1>
//                 <br />
//                 <form onSubmit={handleSubmit}>
//                   <div>
//                     <label htmlFor="username">username</label>
//                     <input
//                       type="text"
//                       name="username"
//                       value={user.username}
//                       onChange={handleInput}
//                       placeholder="username"
//                     />
//                   </div>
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
//                     <label htmlFor="phone">phone</label>
//                     <input
//                       type="number"
//                       name="phone"
//                       value={user.phone}
//                       onChange={handleInput}
//                       placeholder="phone"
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
//                     Register Now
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

// export default Register;





// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Register = () => {

//   const navigate = useNavigate();
  
//   const [user, setUser] = useState({
//     username: "",
//     email: "",
//     phone: "",
//     password: "",
//   });

//   // handling the input values
//   const handleInput = (e) => {
//     console.log(e);
//     let name = e.target.name;
//     let value = e.target.value;

//     setUser({
//       ...user,
//       [name]: value,
//     });
//   };

//   // handle form on submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log(user);

//     try {
//       const response = await fetch("http://localhost:3000/api/auth/register", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(user),
//       });
//       console.log("response data : ", response);

//       if (response.ok) {
//         setUser({ username: "", email: "", phone: "", password: "" });
//         navigate("/login");
//       } 
//       console.log("response");
//     } catch (error) {
//       console.error("register", error);
//     }
//   };

//   return (
//     <>
//       <section>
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
//                 <h1 className="main-heading mb-3">registration form</h1>
//                 <br />
//                 <form onSubmit={handleSubmit}>
//                   <div>
//                     <label htmlFor="username">username</label>
//                     <input
//                       type="text"
//                       name="username"
//                       value={user.username}
//                       onChange={handleInput}
//                       placeholder="username"
//                       id="username"
//                       autoComplete="off"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="email">email</label>
//                     <input
//                       type="text"
//                       name="email"
//                       value={user.email}
//                       onChange={handleInput}
//                       placeholder="email"
//                       id="email"
//                       autoComplete="off"
//                       required
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="phone">phone</label>
//                     <input
//                       type="number"
//                       name="phone"
//                       value={user.phone}
//                       onChange={handleInput}
//                       placeholder="phone"
//                       id="phone"
//                       autoComplete="off"
//                       required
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
//                       id="password"
//                       autoComplete="off"
//                       required
//                     />
//                   </div>
//                   <br />
//                   <button type="submit" className="btn btn-submit">
//                     Register Now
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

// export default Register;







import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth"; // Import the custom hook to access auth context


const Register = () => {
  // State to manage form data
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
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
      const response = await fetch(`${BACKEND_URL}/api/auth/register`, {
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

        setFormData({
          username: "",
          email: "",
          phone: "",
          password: "",
        });

        alert("Registration successful");
        navigate("/login");
      } else {
        alert("Registration failed");
      }
    } catch (error) {
      console.error("Error:", error);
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
                  alt="a nurse with a cute look"
                  width="400"
                  height="500"
                />
              </div>
              {/* our main registration code  */}
              <div className="registration-form">
                <h1 className="main-heading mb-3">registration form</h1>
                <br />
                <form onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="username">username</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="username"
                      id="username"
                      autoComplete="off"
                      required
                    />
                  </div>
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
                    <label htmlFor="phone">phone</label>
                    <input
                      type="number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="phone"
                      id="phone"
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
                    Register Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
  );
};

export default Register;