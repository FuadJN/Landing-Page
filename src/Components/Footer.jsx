import React from "react";
import logo from "../assets/images/logo/Star 1.png";
import fbIcon from "../assets/images/Footer/Frame.svg";
import instaIcon from "../assets/images/Footer/Frame1.svg";
import ytIcon from "../assets/images/Footer/Frame2.svg";

function Footer() {
  return (
    <footer className="bg-[#E1EDE6] py-10 md:py-14">
      
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 lg:gap-28.75">
        
        
        <div className="flex flex-col gap-6 lg:gap-8.75 w-full lg:w-auto">
          <div className="flex items-center gap-2">
            <img src={logo} alt="logo" />
            <span className="font-bold text-[#598D66] text-xl">Ink. House</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-raleway font-medium text-[20px] text-[#2C2D35]">
              +7 (999) 543-54-54
            </span>
            <span className="font-raleway font-medium text-[18px] text-[#86928B]">
              Мастерская
            </span>
          </div>
        </div>

        
        <div className="w-full lg:w-auto">
          <div className="grid grid-cols-2 md:flex md:flex-row gap-8 lg:gap-14.5">
            
            <div className="flex flex-col gap-2">
              <p className="font-medium text-[20px] text-[#2C2D35]">Репродукции</p>
              <ul className="flex flex-col gap-1.5">
                <li><a href="#" className="font-raleway font-medium text-[18px] text-[#86928B] hover:text-[#598D66]">Франция</a></li>
                <li><a href="#" className="font-raleway font-medium text-[18px] text-[#86928B] hover:text-[#598D66]">Германия</a></li>
                <li><a href="#" className="font-raleway font-medium text-[18px] text-[#86928B] hover:text-[#598D66]">Англия</a></li>
              </ul>
            </div>

            
            <div className="flex flex-col gap-2">
              <p className="font-medium text-[20px] text-[#2C2D35]">Новинки</p>
              <ul className="flex flex-col gap-1.5">
                <li><a href="#" className="font-medium text-[18px] text-[#86928B] hover:text-[#598D66]">2021</a></li>
                <li><a href="#" className="font-medium text-[18px] text-[#86928B] hover:text-[#598D66]">2020</a></li>
              </ul>
            </div>

            
            <div className="flex flex-col gap-2">
              <p className="font-medium text-[20px] text-[#2C2D35]">О нас</p>
              <ul className="flex flex-col gap-1.5">
                <li><a href="#" className="font-raleway font-medium text-[18px] text-[#86928B] hover:text-[#598D66]">Художники</a></li>
                <li><a href="#" className="font-raleway font-medium text-[18px] text-[#86928B] hover:text-[#598D66]">Менеджеры</a></li>
              </ul>
            </div>
          </div>
        </div>

        
        <div className="flex flex-col gap-4 lg:gap-2.5 w-full lg:w-auto items-start lg:items-end">
          <div className="flex items-center justify-center gap-6 lg:gap-7.5">
            <a href="#" className="hover:opacity-70"><img src={fbIcon} alt="Facebook" /></a>
            <a href="#" className="hover:opacity-70"><img src={instaIcon} alt="Instagram" /></a>
            <a href="#" className="hover:opacity-70"><img src={ytIcon} alt="Youtube" /></a>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-1">
            <span className="font-medium text-[12px] text-[#86928B]">Ink. House ®</span>
            <span className="font-medium text-[12px] text-[#86928B]">All rights reserved</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;