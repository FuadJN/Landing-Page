import React from "react";
import bgImage from "../assets/images/Banner/pic_background1.png";
import logoStar from "../assets/images/Banner/Star2.png";

function Banner() {
  return (
    <div
      className="relative w-full min-h-125 md:h-143.5 bg-cover bg-center bg-no-repeat flex items-center px-4 py-12 md:py-0"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 md:gap-7.5">
        <div className="w-full flex items-start gap-3 md:gap-5">
          <img
            src={logoStar}
            alt="logoStar"
            className="w-10 md:w-auto object-contain mt-1 md:mt-2"
          />
          <h2 className="max-w-full md:max-w-105.25 font-medium text-[28px] md:text-[40px] leading-[110%] text-[#F4F6F5]">
            Новая коллекция французских авторов
          </h2>
        </div>

        <p className="max-w-full md:max-w-135 font-medium text-[16px] md:text-[18px] leading-[150%] text-white">
          Сложно сказать, почему акционеры крупнейших компаний призывают нас к
          новым свершениям, которые, в свою очередь, должны быть заблокированы в
          рамках своих собственных рациональных ограничений.
          <br className="hidden md:block" /> <br className="hidden md:block" />
          Принимая во внимание показатели успешности, граница обучения кадров
          предопределяет высокую востребованность направлений прогрессивного
          развития.
        </p>

        <button className="flex justify-center items-center px-10 md:px-15 py-4 md:py-5 w-full sm:w-64.25 h-16 bg-[#EEDB6D] text-[#2C2D35] font-medium transition-colors hover:bg-[#d4c15b] cursor-pointer">
          Ознакомиться
        </button>
      </div>
    </div>
  );
}

export default Banner;
