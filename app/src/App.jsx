import { Routes, Route, Link } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { BiSupport } from "react-icons/bi";
import { IoMdContact } from "react-icons/io";
import Home from "./Home.jsx";
import Fixednav from "./Fixednav.jsx";
import Support from "./Support.jsx";
import Profile from "./Profile.jsx";
import "./index.css";
import "./App.css";

function App() {
  return (
    <div className="App">
      <nav className="Fixed-nav">
        <ul>
          <li>
            <Link to="/" className="nav-link" title="HOME" arial-label="Home">
              <IoHome />
            </Link>
          </li>
          <li>
            <Link to="/Fixednav" className="nav-link" title="NewArrival" arial-label="New Arrival">
              <BiSolidCategoryAlt />
            </Link>
          </li>
          <li>
            <Link to="/support" className="nav-link" title="Support" arial-label="Support">
              <BiSupport />
            </Link>
          </li>
          <li>
            <Link to="/Profile" className="nav-link" title="Profile" aria-label="Profile">
              <IoMdContact />
            </Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home  />} />
        <Route path="/fixednav" element={<Fixednav />} />
        <Route path="/support" element={<Support />} />
        <Route path="Profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default App;
