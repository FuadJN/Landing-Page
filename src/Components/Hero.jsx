import React from "react";
import heroImage from "../assets/images/Hero/Layer 0 1.png";

function Hero() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-7.5">
        
        
        <img
          src={heroImage}
          alt="HeroBird"
          className="w-full max-w-75 md:max-w-125 lg:w-133 lg:h-155.25 object-contain flex-none order-2 lg:order-1"
        />

        
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left py-10 lg:py-36.25 order-1 lg:order-2">
          
          
          <h1 className="w-full lg:w-135 mb-5 font-raleway font-medium text-[32px] md:text-[48px] lg:text-[60px] leading-[110%] text-[#2C2D35]">
            Реплики картин от <span className="text-[#598D66]">Ink. House</span>
          </h1>

          
          <p className="w-full lg:w-135 mb-10 lg:mb-15 font-raleway font-medium text-[16px] lg:text-[18px] leading-[150%] text-[#86928B]">
            Высокое качество отрисовки на плотной бумаге или льняном холсте.
            Редкие произведения, доступные цены.
          </p>

          
          <button className="flex flex-row justify-center items-center px-15 py-5 gap-1.5 w-full sm:w-56.75 h-16.25 border border-[#598D66] text-[#598D66] font-medium text-[20px] hover:bg-[#598D66] hover:text-white transition-all cursor-pointer">
            Продукция
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;