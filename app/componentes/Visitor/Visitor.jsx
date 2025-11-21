"use client";

import { useState } from "react";
import Image from "next/image";

const cards = [
  {
    title: " کد دستوری",
    imgGray: "/images/USSD-gray.svg",
    imgColor: "/images/USSD-p.svg",
  },
  {
    title: "فیلیمو ",
    imgGray: "/images/filimo-black.svg",
    imgColor: "/images/filimo.svg",
  },
  {
    title: " استعلام وضعیت سیم کارت",
    imgGray: "/images/Inquiry-gray.svg",
    imgColor:"/images/Inquiry.svg",
  },
  {
    title: "بسته دست دوز ",
    imgGray: "/images/dooz.svg",
    imgColor: "/images/dooz-hover.svg",
  },
  {
    title: "دریافت نمایندگی",
    imgGray: "/images/store-.svg",
    imgColor: "/images/store-primary-.svg",
  },
  {
    title: "  سیم کارت x100",
    imgGray: "/images/x100-black.svg",
    imgColor: "/images/x100.svg",
  },
  {
    title: "  معرفی به دوستان  ",
    imgGray: "/images/referral-black.svg",
    imgColor: "/images/referral.svg",
  },
];

export default function HeroCards() {
const [hoveredIndex, setHoveredIndex] = useState(null);


  return (
    <div className="max-w-7xl mx-auto px-4 my-12 ">
        <h2 className="text-center mb-6 text-2xl font-bold">پر بازدیدترین ها</h2>
      <div dir="rtl" className="flex justify-center mr-6 lg:mr-0">
        {cards.map((card, index) => (
            
          <div
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="flex flex-col items-center justify-center w-50 h-56 p-6 cursor-pointer transition-all duration-300 border-2 border-[#EFF1F2] rounded-2xl mx-2 lg:border-0 hover:bg-[#dbe0e3]  lg:hover:rounded-2xl hover:shadow-lg hover:transform-content"
          >
            <div className="w-fill overflow-hidden rounded-lg">
              <Image
                src={hoveredIndex === index ? card.imgColor : card.imgGray}
                alt={card.title}
                width={100}
                height={150}
                className="object-cover transition-all duration-300"
              />
            </div>
            <div
              className={`text-center text-sm font-medium mt-4 transition-colors duration-300 ${
                hoveredIndex === index ? "text-[#A72B77]" : "text-[#6F797A]"
              }`}
            >
              {card.title}
            </div>
            
          </div>
          
        ))}
         
      </div>
      
    </div>
  );
}
