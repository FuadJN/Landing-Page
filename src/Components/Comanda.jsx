import React from "react";
import firstImg from "../assets/images/Comanda/ramka.png";
import handImg from "../assets/images/Comanda/handPen.png";
import pic1 from "../assets/images/Comanda/girl.png";
import pic2 from "../assets/images/Comanda/boy.jpg";
import pic3 from "../assets/images/Comanda/boy2.jpg";

function Comanda() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 md:py-20">
      <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-7.5">
        <div className="relative w-75 h-87.5 md:w-112.5 md:h-125 lg:w-125 lg:h-150 flex-none">
          <img
            src={firstImg}
            alt="ramka"
            className="absolute w-full h-full lg:w-125 lg:h-137.5 object-contain"
          />
          <img
            src={handImg}
            alt="handPencil"
            className="absolute w-40 md:w-68 lg:w-67.25 h-auto left-8 md:left-12 top-4 object-contain"
          />
        </div>

        <div className="flex flex-col items-center lg:items-start gap-5 w-full lg:w-180">
          <div className="flex flex-col items-center lg:items-start gap-4 text-center lg:text-left">
            <h1 className="w-full lg:w-70.25 font-raleway font-medium text-[32px] md:text-[40px] leading-[110%] text-[#2C2D35]">
              Наша команда
            </h1>
            <p className="max-w-full lg:max-w-175 font-raleway font-medium text-[16px] md:text-[18px] leading-[150%] text-[#2C2D35]">
              Значимость этих проблем настолько очевидна, что базовый вектор
              развития позволяет оценить значение экспериментов, поражающих по
              своей масштабности и грандиозности. Мы вынуждены отталкиваться от
              того, что консультация с широким активом.
            </p>
          </div>

          <div className="flex justify-center lg:justify-start gap-5 md:gap-7.5">
            <img
              src={pic1}
              alt="girl"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
            />
            <img
              src={pic2}
              alt="boy"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
            />
            <img
              src={pic3}
              alt="boy2"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Comanda;
