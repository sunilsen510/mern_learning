// import React from 'react'
// import { useState } from "react";

// const Contact = () => {

//    const [contact, setContact] = useState({
//     username: "",
//     email: "",
//     message: "",
//   });

//   // lets tackle our handleInput
//   const handleInput = (e) => {
//     const name = e.target.name;
//     const value = e.target.value;

//     setContact({
//       ...contact,
//       [name]: value,
//     });

//     // or   // using spread operator

//     // setContact((prev) => ({
//     //   ...prev, 
//     //   [name]: value,
//     // }))
//   };

//   // handle fomr getFormSubmissionInfo
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log(contact);
//   };

//   return (
//     <>
//         <section className="section-contact">
//         <div className="contact-content container">
//           <h1 className="main-heading">contact us</h1>
//         </div>
//         {/* contact page main  */}
//         <div className="container grid grid-two-cols">
//           <div className="contact-img">
//             <img src="/images/design.jpg" alt="we are always ready to help" />
//           </div>

//           {/* contact form content actual  */}
//           <section className="section-form">
//             <form onSubmit={handleSubmit}>
//               <div>
//                 <label htmlFor="username">username</label>
//                 <input
//                   type="text"
//                   name="username"
//                   id="username"
//                   autoComplete="off"
//                   value={contact.username}
//                   onChange={handleInput}
//                   placeholder="username"
//                   required
//                 />
//               </div>

//               <div>
//                 <label htmlFor="email">email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   autoComplete="off"
//                   value={contact.email}
//                   onChange={handleInput}
//                   placeholder="email"
//                   required
//                 />
//               </div>

//               <div>
//                 <label htmlFor="message">message</label>
//                 <textarea
//                   name="message"
//                   id="message"
//                   autoComplete="off"
//                   value={contact.message}
//                   onChange={handleInput}
//                   required
//                   cols="30"
//                   rows="6"
//                   placeholder="message"
//                 ></textarea>
//               </div>

//               <div>
//                 <button type="submit">submit</button>
//               </div>
//             </form>
//           </section>
//         </div>

//         <section className="mb-3">
//           <iframe
//             src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14868142.457688509!2d76.97597964339052!3d24.522933757739313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1761732788904!5m2!1sen!2sin"
//             width="100%"
//             height="450"
//             style={{ border: 0 }}
//             allowFullScreen
//             loading="lazy"
//             referrerPolicy="no-referrer-when-downgrade"
//           ></iframe>
//         </section>
//       </section>
//     </>
//   )
// }

// export default Contact






// // import React, { useState } from 'react';
// // import { useNavigate } from "react-router-dom";
// // import { useAuth } from "../store/auth"; // Import the custom hook to access auth context
// // import { toast } from "react-toastify";

// // const Contact = () => {

// //   // State to manage form data
// //     const [formData, setFormData] = useState({
// //       username: "",
// //       email: "",
// //       message: ""
// //     });


// //     const handleChange = (e) => {
// //         const { name, value } = e.target;
// //         setFormData({
// //           ...formData,
// //           [name]: value,
// //         });
// //       };
    
// //       const { storeTokenInLocalStorage } = useAuth(); // Get the function to store token
    
// //       const navigate = useNavigate();
    
// //       const BACKEND_URL = import.meta.env.VITE_BACKEND_URL; // Getting the backend URL from the .env file
    
// //       const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         console.log("Form submitted:", formData);
    
// //         try {
// //           const response = await fetch(`${BACKEND_URL}/api/form/contact`, {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //             },
// //             body: JSON.stringify(formData), // Convert JS object to JSON string
// //           });
    
          
    
// //           const data = await response.json();
// //           console.log(data);
    
// //           // Clearing the form after submission
// //           if (response.ok) {
// //             storeTokenInLocalStorage(data.token); // Save the token in local storage
// //             toast.success("Contact successful");     // Success message
// //             setFormData({
// //               username: "",
// //               email: "",
// //               message: ""
// //             });
// //             navigate("/");
// //             // alert("Login successful");
// //           } else {
// //             // alert("Login failed, please try again.");
// //             toast.error(data.message[0]?.message || "Contact failed"); // Error message
// //           }
// //         } catch (error) {
// //           // console.error("Error:", error);
// //           toast.error("An error occurred. Please try again.", error);       // Error message
// //       }
// //     };
    
// //   return (
// //     <>
// //         <section className="section-contact">
// //         <div className="contact-content container">
// //           <h1 className="main-heading">contact us</h1>
// //         </div>
// //         {/* contact page main  */}
// //         <div className="container grid grid-two-cols">
// //           <div className="contact-img">
// //             <img src="/images/design.jpg" alt="we are always ready to help" />
// //           </div>

// //           {/* contact form content actual  */}
// //           <section className="section-form">
// //             <form onSubmit={handleSubmit}>
// //               <div>
// //                 <label htmlFor="username">username</label>
// //                 <input
// //                   type="text"
// //                   name="username"
// //                   id="username"
// //                   autoComplete="off"
// //                   value={formData.username}
// //                   onChange={handleChange}
// //                   placeholder="username"
// //                   required
// //                 />
// //               </div>

// //               <div>
// //                 <label htmlFor="email">email</label>
// //                 <input
// //                   type="email"
// //                   name="email"
// //                   id="email"
// //                   autoComplete="off"
// //                   value={formData.email}
// //                   onChange={handleChange}
// //                   placeholder="email"
// //                   required
// //                 />
// //               </div>

// //               <div>
// //                 <label htmlFor="message">message</label>
// //                 <textarea
// //                   name="message"
// //                   id="message"
// //                   autoComplete="off"
// //                   value={formData.message}
// //                   onChange={handleChange}
// //                   required
// //                   cols="30"
// //                   rows="6"
// //                   placeholder="message"
// //                 ></textarea>
// //               </div>

// //               <div>
// //                 <button type="submit">submit</button>
// //               </div>
// //             </form>
// //           </section>
// //         </div>

// //         <section className="mb-3">
// //           <iframe
// //             src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14868142.457688509!2d76.97597964339052!3d24.522933757739313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1761732788904!5m2!1sen!2sin"
// //             width="100%"
// //             height="450"
// //             style={{ border: 0 }}
// //             allowFullScreen
// //             loading="lazy"
// //             referrerPolicy="no-referrer-when-downgrade"
// //           ></iframe>
// //         </section>
// //       </section>
// //     </>
// //   )
// // }

// // export default Contact;






import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";
import { toast } from "react-toastify";

const Contact = () => {
  const [contact, setContact] = useState({
    username: "",
    email: "",
    message: "",
  });

  const { storeTokenInLocalStorage } = useAuth();
  const navigate = useNavigate();

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL; // from .env file

  // handle input
  const handleInput = (e) => {
    const { name, value } = e.target;
    setContact({
      ...contact,
      [name]: value,
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted:", contact);

    try {
      const response = await fetch(`${BACKEND_URL}/api/form/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contact),
      });

      const data = await response.json();
      console.log("Response from backend:", data);

      if (response.ok) {
         storeTokenInLocalStorage(data.token); // Save the token in local storage
        toast.success("Message sent successfully! ✅");
        setContact({
          username: "",
          email: "",
          message: "",
        });
        navigate("/"); // redirect to home after success
      } else {
        toast.error(data.message || "Failed to send message ❌");
      }
    } catch (error) {
      console.error("Error in contact form:", error);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <>
      <section className="section-contact">
        <div className="contact-content container">
          <h1 className="main-heading">contact us</h1>
        </div>

        {/* contact page main */}
        <div className="container grid grid-two-cols">
          <div className="contact-img">
            <img src="/images/design.jpg" alt="we are always ready to help" />
          </div>

          {/* contact form content actual */}
          <section className="section-form">
            <form onSubmit={handleSubmit}>
              <div>
                <label htmlFor="username">username</label>
                <input
                  type="text"
                  name="username"
                  id="username"
                  autoComplete="off"
                  value={contact.username}
                  onChange={handleInput}
                  placeholder="username"
                  required
                />
              </div>

              <div>
                <label htmlFor="email">email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  autoComplete="off"
                  value={contact.email}
                  onChange={handleInput}
                  placeholder="email"
                  required
                />
              </div>

              <div>
                <label htmlFor="message">message</label>
                <textarea
                  name="message"
                  id="message"
                  autoComplete="off"
                  value={contact.message}
                  onChange={handleInput}
                  required
                  cols="30"
                  rows="6"
                  placeholder="message"
                ></textarea>
              </div>

              <div>
                <button type="submit">submit</button>
              </div>
            </form>
          </section>
        </div>

        <section className="mb-3">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14868142.457688509!2d76.97597964339052!3d24.522933757739313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1761732788904!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>
      </section>
    </>
  );
};

export default Contact;
