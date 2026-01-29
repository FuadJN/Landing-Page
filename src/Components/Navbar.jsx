import React, { useState } from "react";
import logo from "../assets/images/logo/Star 1.png";
import cartIcon from "../assets/images/Icons/Frame 217.svg";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#E1EDE6] relative z-50">
      <div className="flex justify-around items-center h-15 px-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="logo" />
          <span className="font-bold text-[#598D66]">Ink. House</span>
        </div>

        <div className="hidden md:flex justify-center items-center gap-15">
          <ul className="flex justify-center items-center gap-15">
            <li>
              <a href="#" className="font-medium text-[20px] text-[#2C2D35]">
                Репродукции
              </a>
            </li>
            <li>
              <a href="#" className="font-medium text-[20px] text-[#2C2D35]">
                Новинки
              </a>
            </li>
            <li>
              <a href="#" className="font-medium text-[20px] text-[#2C2D35]">
                О нас
              </a>
            </li>
          </ul>
          <div>
            <a href="#">
              <img src={cartIcon} alt="Cart" />
            </a>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 cursor-pointer"
        >
          <span
            className={`h-0.5 bg-[#2C2D35] transition-all duration-300 ${isOpen ? "w-8 rotate-45 translate-y-2" : "w-8"}`}
          ></span>
          <span
            className={`h-0.5 bg-[#2C2D35] transition-all duration-300 ${isOpen ? "opacity-0" : "w-8"}`}
          ></span>
          <span
            className={`h-0.5 bg-[#2C2D35] transition-all duration-300 ${isOpen ? "w-8 -rotate-45 -translate-y-2" : "w-8"}`}
          ></span>
        </button>
      </div>

      <div
        className={`
        absolute top-15 left-0 w-full bg-[#E1EDE6] transition-all duration-300 ease-in-out md:hidden overflow-hidden
        ${isOpen ? "max-h-75 border-t border-[#c5d8cc]" : "max-h-0"}
      `}
      >
        <ul className="flex flex-col items-center gap-6 py-8">
          <li>
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="font-medium text-[20px] text-[#2C2D35]"
            >
              Репродукции
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="font-medium text-[20px] text-[#2C2D35]"
            >
              Новинки
            </a>
          </li>
          <li>
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="font-medium text-[20px] text-[#2C2D35]"
            >
              О нас
            </a>
          </li>
          <li>
            <a href="#" onClick={() => setIsOpen(false)}>
              <img src={cartIcon} alt="Cart" className="w-6 h-6" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
