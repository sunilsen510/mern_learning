import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home  from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services  from "./pages/Services";
import Register  from "./pages/Register";
import Login  from "./pages/Login";
import Logout from "./pages/Logout";
import Error from "./pages/Error";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './App.css'


const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Services />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} /> 
        <Route path="*" element={<Error />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;