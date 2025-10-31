// import { createContext, useContext, useState, useEffect } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   // const [token, setToken] = useState("");
//   const [token, setToken] = useState(localStorage.getItem("token")); // Get token from local storage
//   const [loggedInUser, setLoggedInUser] = useState(""); // Store logged-in user data


  
//   //function to stored the token in local storage
//   const storeTokenInLocalStorage = (serverToken) => {
//     setToken(serverToken);
//     return localStorage.setItem("token", serverToken);
//   };

//   //   this is the get the value in either true or false in the original state of token
//   let isLoggedIn = !!token;
//   console.log("token", token);
//   console.log("isLoggedin ", isLoggedIn);

//   //   to check whether is loggedIn or not
//   const LogoutUser = () => {
//     setToken("");
//     return localStorage.removeItem("token");
//   };

// // Get User Data from the backend
//   const getUserData = async () => {
//     try {
//       const backendURL = import.meta.env.VITE_BACKEND_URL; // Backend URL from environment
//       const url = `${backendURL}/api/auth/user`; // API endpoint for user data

//       const response = await fetch(url, {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`, // Send token with the request
//         },
//       });

//       if (response.ok) {
//         const data = await response.json(); // Get user data from the response
//         setLoggedInUser(data); // Set user data in state
//       } else {
//         console.log("Failed to Fetch Data");
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // Fetch user data once the component is mounted
//   useEffect(() => {
//     getUserData();
//   }, []);


//   return (
//     <AuthContext.Provider value={{ isLoggedIn, storeTokenInLocalStorage, LogoutUser, loggedInUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const authContextValue = useContext(AuthContext);
//   if (!authContextValue) {
//     throw new Error("useAuth used outside of the Provider");
//   }
//   return authContextValue;
// };




import { createContext, useContext, useState, useEffect } from "react";

// Create context
export const AuthContext = createContext();

// AuthProvider component
export const AuthProvider = ({ children }) => {
  // ✅ Get token from localStorage (if available)
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  // ✅ Store logged-in user info
  const [loggedInUser, setLoggedInUser] = useState(null);

  // ✅ Derived state — check login status
  const isLoggedIn = Boolean(token);

  // -------------------------------------------------------------------
  // Store token in both state & localStorage
  const storeTokenInLocalStorage = (serverToken) => {
    setToken(serverToken);
    localStorage.setItem("token", serverToken);
  };

  // -------------------------------------------------------------------
  // Logout — clear token and user
  const LogoutUser = () => {
    setToken("");
    setLoggedInUser(null);
    localStorage.removeItem("token");
  };

  // -------------------------------------------------------------------
  // Fetch user data from backend (protected route)
  const getUserData = async () => {
    if (!token) return; // ✅ Don’t call API if no token

    try {
      const backendURL = import.meta.env.VITE_BACKEND_URL;
      const response = await fetch(`${backendURL}/api/auth/user`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        // ✅ Handle 401 or expired token
        if (response.status === 401) {
          console.warn("Token expired or invalid. Logging out...");
          LogoutUser();
        } else {
          console.error("Failed to fetch user data:", response.status);
        }
        return;
      }

      const data = await response.json();
      setLoggedInUser(data);
      console.log("User data fetched:", data);
    } catch (error) {
      console.error("Error fetching user data:", error.message);
    }
  };

  // -------------------------------------------------------------------
  // Fetch user data when token changes
  useEffect(() => {
    getUserData();
  }, [token]); // ✅ Runs again if token updates (like after login)

  // -------------------------------------------------------------------
  // Provide auth data to rest of app
  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        storeTokenInLocalStorage,
        LogoutUser,
        loggedInUser,
        token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// -------------------------------------------------------------------
// Custom hook for easy context access
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
