"use client";

import { useState } from "react";
import Image from "next/image";

const cards = [
  {
    title: "خرید سیم‌کارت",
    imgGray: "/images/sim-managment-gray.svg",
    imgColor: "/images/sim-managment-primary.svg",
  },
  {
    title: "خرید بسته",
    imgGray: "/images/mix-gray.svg",
    imgColor: "/images/mix-primary.svg",
  },
  {
    title: "افزایش اعتبار",
    imgGray: "/images/charge-gray.svg",
    imgColor: "/images/charge-primary.svg",
  },
  {
    title: "پرداخت صورت‌حساب",
    imgGray: "/images/paybill-gray.svg",
    imgColor: "/images/paybill-primary.svg",
  },
  {
    title: "دریافت نمایندگی",
    imgGray: "/images/store-.svg",
    imgColor: "/images/store-primary-.svg",
  },
  {
    title: "نواحی تحت پوشش",
    imgGray: "/images/coverage-gray.svg",
    imgColor: "/images/coverage-primary.svg",
  },
];

export default function HeroCards() {
const [hoveredIndex, setHoveredIndex] = useState(null);


  return (
    <div className="max-w-7xl mx-auto px-4 mt-16 flex justify-center">
        
      <div dir="rtl" className="w-full flex flex-wrap lg:flex-nowrap justify-center gap-6 ">
        {cards.map((card, index) => (
            
          <div
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="flex flex-col items-center justify-center w-30 h-40  md:w-80  border lg:border-0  lg:w-30   xl:w-50  p-3 cursor-pointer transition-all duration-300 rounded-2xl lg:rounded-0 lg:hover:rounded-2xl hover:shadow-xl"
          >
            <div className="w-[50px]  overflow-hidden rounded-lg">
              <Image
                src={hoveredIndex === index ? card.imgColor : card.imgGray}
                alt={card.title}
                width={100}
                height={130}
                className="object-cover transition-all duration-300"
              />
            </div>
            <div
              className={`text-center text-sm font-medium mt-2 transition-colors duration-300 ${
                hoveredIndex === index ? "text-[#A72B77]" : "text-gray-700"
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
