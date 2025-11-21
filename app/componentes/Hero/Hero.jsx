"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function HeroSlider() {
    const slides = [
        {
            title: "به خوشامدگویی پر از اتفاق خوب",
            subtitle: "ویژه تازه واردهای رایتل",
            button: "اطلاعات بیشتر",
            image: "/images/Slider-600x600-1.jpg",
        },
        {
            title: "سیم‌کارت دائمی طرح X",
            subtitle: "  پُرگیگ‌ترین سیم‌کارت کشور !",
            button: " اطلاعات بیشتر",
            image: "/images/500-500-سیم-کارت-دائمی.jpg",
        },
        {
            title: "فیلم‌نت",
            subtitle: "جدیدترین بسته‌های ماتماشای فیلم و سریال  بدون حق اشتراک",
            button: " اطلاعات بیشتر",
            image: "/images/همکاری-با-فیلم-نت-Main-Banner-500-500.jpg",
        },
        {
            title: "فیلیمو",
            subtitle: " با اینترنت رایتل، رایگان فیلم ببینید!",
            button: " اطلاعات بیشتر",
            image: "/images/فیلیمو-1404-اسلایدر-سایت.jpg",
        },
        {
            title: "اینترنتت رو رایگان کن!",
            subtitle: " 10 گیگابایت اینترنت برای معرفی هر دوست!",
            button: " اطلاعات بیشتر",
            image: "/images/600x600-معرفی-به-دوستان.jpg",
        },
        {
            title: " سهولت استفاده از خدمات !",
            subtitle: "  با اپلیکیشن رایتل من ،5 گیگابایت اینترنت هدیه نصب  !",

            button: " اطلاعات بیشتر",
            image: "/images/رایتل-من-Main-Banner-600-600.jpg",
        },
        {
            title: " یک شروع پُر انرژی !",
            subtitle: "  سیم‌کارت اعتباری رایتل",

            button: " اطلاعات بیشتر",
            image: "/images/500-500-سیم-کارت-اعتباری.jpg",
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 mt-8 relative">
               <div className="custom-prev absolute left-2 w-10 h-10 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-[#A72B77] bg-[#a72b7833] border border-[#A72B77] text-center
               hover:bg-[#A72B77] p-2 rounded-3xl hover:text-white text-sm">
                    &#10094; 
                </div>
                <div className="custom-next absolute right-1 top-1/2 -translate-y-1/2 z-10 cursor-pointer  text-[#A72B77] bg-[#a72b7833] border border-[#A72B77] text-center w-10 h-10 hover:bg-[#A72B77] p-2 rounded-3xl hover:text-white text-sm">
                    &#10095; 
                </div>
            <Swiper
                modules={[Navigation, Autoplay]}
                navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                }}
                autoplay={{ delay: 4000 }}
                loop
                className="rounded-lg overflow-hidden"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="h-[420px] flex flex-col-reverse lg:flex-row items-center gap-6 md:gap-12 p-6 ">

                            <div dir="rtl" className="md:w-1/2 flex flex-col gap-4">
                                <h2 className="text-2xl md:text-4xl font-bold">{slide.title}</h2>
                                <p className="text-gray-700 text-lg">{slide.subtitle}</p>
                                <button className="btn bg-[#A72B77] rounded-xl text-white w-full md:w-max px-6 py-2 mt-2">
                                    {slide.button}
                                </button>
                            </div>


                            <div className="w-[200px] lg:w-[420px] lg:h-[420px]">
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="w-full h-full cover rounded-lg shadow-lg"
                                />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
             
            </Swiper>
        </div>
    );
}
