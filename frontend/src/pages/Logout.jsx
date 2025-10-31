import React from 'react'
import { useEffect } from "react";
import { useAuth } from "../store/auth";
import { Navigate } from "react-router-dom";


const Logout = () => {
    const { LogoutUser } = useAuth();

  useEffect(() => {
    LogoutUser();
  }, [LogoutUser]);

  return <Navigate to="/login" />;
}

export default Logout;




// import { useEffect } from "react";
// import { Navigate } from "react-router-dom";
// import { useAuth } from "../store/auth";

// const Logout = () => {
//   const { LogoutUser } = useAuth(); // Get the logout function from context

//   useEffect(() => {
//     LogoutUser(); // Call logout function when the component loads
//   }, [LogoutUser]);

//   return <Navigate to="/login" />; // Redirect the user to the login page
// };

// export default Logout;
