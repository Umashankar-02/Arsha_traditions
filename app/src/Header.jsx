import React from "react";
import logo from "./assets/Logo.png";
import { FaSearch } from "react-icons/fa";
const Header = () => {
  const title = "Arsha traditions";
  const Search = "SearchFashions";
  const Search_icon = <FaSearch />;
  return (
    <div className="Header flex justify-items-end items-center text-white bg-neutral-600 h-15">
      <img src={logo} alt="Logo" className="logo" />
      <h1 className="title pl-20">{title}</h1>
      <span className="SearchBar flex items-center">
        <input type="`text" placeholder={Search} />
      </span>
    </div>
  );
};
export default Header;
