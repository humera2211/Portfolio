import { nav } from "framer-motion/client";
import { useState } from "react";
import { FaBars} from "react-icons/fa";
import { FaX } from "react-icons/fa6";


const Navbar = () => {

  const [showMenu,setshowMenu]=useState(false);


  return (
    <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg ">
      <div className="container flex justify-between mx-auto items-center ">
        {/* logo */}
        <div>
          <a href="#" className="text-2xl font-bold text-white">
            Humera
            <span className="text-purple mx-1">Khan</span>
            <div className="w-4 h-4 bg-purple rounded-full"></div>
          </a>
        </div>

        {/* Menu options */}
        <div className="hidden md:flex space-x-5 ">
          <a
            href="#home"
            className="relative  text-white/80 transition duration hover:text-purple group"
          >
            <span>Home</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>

          <a
            href="#about"
            className="relative  text-white/80 transition duration hover:text-purple group"
          >
            <span>About</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>

          <a
            href="#skills"
            className="relative  text-white/80 transition duration hover:text-purple group"
          >
            <span>Skills</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>

          <a
            href="#project"
            className="relative  text-white/80 transition duration hover:text-purple group"
          >
            <span>Project</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>


          <a
            href="#contact"
            className="relative  text-white/80 transition duration hover:text-purple group"
          >
            <span>Contact</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>
        </div>

        {/* mobile screen menu options */}
        <div className="md:hidden">
          {showMenu ? (
            <FaX
              onClick={() => setshowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            ></FaX>
          ) : (
            <FaBars
              onClick={() => setshowMenu(!showMenu)}
              className="text-2xl cursor-pointer"
            ></FaBars>
          )}
        </div>
      </div>

      {/* mobile screen menu  */}
      {showMenu && (
        <div className="md:hidden mt-4 p-4  bg-dark-300 h-screen rounded-lg flex flex-col justify-center items-center">
          <a
            onClick={() => setshowMenu(!showMenu)}
            href="#home"
            className="relative p-4  text-white/80 transition duration hover:text-purple group"
          >
            <span>Home</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>

          <a
            onClick={() => setshowMenu(!showMenu)}
            href="#about"
            className="relative p-4 text-white/80 transition duration hover:text-purple group"
          >
            <span>About</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>

          <a
            onClick={() => setshowMenu(!showMenu)}
            href="#skills"
            className="relative p-4  text-white/80 transition duration hover:text-purple group"
          >
            <span>Skills</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>

          <a
            onClick={() => setshowMenu(!showMenu)}
            href="#project"
            className="relative p-4  text-white/80 transition duration hover:text-purple group"
          >
            <span>Project</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>

          <a
            onClick={() => setshowMenu(!showMenu)}
            href="#contact"
            className="relative p-4  text-white/80 transition duration hover:text-purple group"
          >
            <span>Contact</span>
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full "></span>
            {/*line ke liye*/}
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
