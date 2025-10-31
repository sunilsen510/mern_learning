// import React from 'react'
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../store/auth";

// const Header = () => {
//   const { isLoggedIn } = useAuth();
//   console.log("login or not ", isLoggedIn);

//   return (
//       <>
//          <header>
//         <div className="container">
//           <div className='head-container'>

//           <div className="logo-brand">
//             <NavLink to="/">Logo</NavLink>
//           </div>

//             <nav>
//               <ul>
//                 <li>
//                   <NavLink to="/"> Home </NavLink>
//                 </li>
//                 <li>
//                   <NavLink to="/about"> About </NavLink>
//                 </li>
//                 <li>
//                   <NavLink to="/service"> Services </NavLink>
//                 </li>
//                 <li>
//                   <NavLink to="/contact"> Contact </NavLink>
//                 </li>

//                 {isLoggedIn ? (
//                   <li>
//                     <NavLink to="/logout">Logout</NavLink>
//                   </li>
//                 ) : (
//                   <>
//                     <li>
//                       <NavLink to="/register"> Register </NavLink>
//                     </li>
//                     <li>
//                       <NavLink to="/login"> Login </NavLink>
//                     </li>
//                   </>
//                 )}
//               </ul>
//             </nav>
//           </div>
//         </div>
//       </header>
//       </>
//   )
// }

// export default Header




import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from  "../store/auth"; // Import AuthContext

const Header = () => {
  // Destructure user info and login state from AuthContext
  const { isLoggedIn, loggedInUser } = useAuth();

  return (
    <header className="w-full flex items-center justify-between p-3 shadow-sm">

     <div className='container'>
          {/* Logo Section */}
      <div className="main-logo">
        <Link to="/">
          <h1 className="font-medium text-sm hover:text-blue-800 transition-colors">
            Logo
          </h1>
        </Link>
      </div>

      {/* Display username if logged in */}
      {loggedInUser?.user?.username && (
        <p className="text-gray-600 font-medium">
          Welcome, <span className="text-orange-700">{loggedInUser.user.username}</span>!
        </p>
      )}

      {/* ✅ Navigation Section */}
      <nav className="text-lg">
        <ul className="flex font-medium items-center gap-5">
          <li className="m-3">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `py-2 ${isActive ? "text-orange-700" : "text-gray-700"}`
              }
            >
              Home
            </NavLink>
          </li>

          <li className="m-3">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `py-2 ${isActive ? "text-orange-700" : "text-gray-700"}`
              }
            >
              About
            </NavLink>
          </li>

          <li className="m-3">
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `py-2 ${isActive ? "text-orange-700" : "text-gray-700"}`
              }
            >
              Services
            </NavLink>
          </li>

          <li className="m-3">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-2 ${isActive ? "text-orange-700" : "text-gray-700"}`
              }
            >
              Contact
            </NavLink>
          </li>

          {/* ✅ Conditional Rendering Based on Auth */}
          {isLoggedIn ? (
            <li className="m-3">
              <NavLink
                to="/logout"
                className={({ isActive }) =>
                  `py-2 ${
                    isActive ? "text-orange-700" : "text-gray-700"
                  } hover:text-blue-400`
                }
              >
                Logout
              </NavLink>
            </li>
          ) : (
            <>
              <li className="m-3">
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `py-2 ${isActive ? "text-orange-700" : "text-gray-700"}`
                  }
                >
                  Register
                </NavLink>
              </li>

              <li className="m-3">
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `py-2 ${isActive ? "text-orange-700" : "text-gray-700"}`
                  }
                >
                  Login
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </nav>
     </div>
    </header>
  );
};

export default Header;
