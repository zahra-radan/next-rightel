'use client';
import Image from 'next/image';
import { useRef } from 'react';

export default function NewsSectionWithScroll() {
    const scrollRef = useRef(null);

    const scrollLeft = () => {
        scrollRef.current?.scrollBy({ left: -380, behavior: 'smooth' });
    };

    const scrollRight = () => {
        scrollRef.current?.scrollBy({ left: 380, behavior: 'smooth' });
    };
    const news = [
        {
            id: 1,
            date: "۱۴۰۴ آبان ۱۱",
            title: "افتتاح شبکه فیبرنوری رایتل در میانه با حضور وزیر ارتباطات",
            desc: "شبکه فیبرنوری شرکت خدمات ارتباطی رایتل در شهر میانه با حضور وزیر ارتباطات و فناوری اطلاعات، استاندار آذربایجان شرقی و مدیران عامل ایرانسل و رایتل افتتاح شد.",
            image: "/images/111-scaled.jpg",
            link: "#"
        },
        {
            id: 2,
            date: "۱۴۰۴ آبان ۱۸",
            title: "حضور رایتل در نخستین کنفرانس بین‌المللی بلاکچین",
            desc: "رویداد «دی‌بلاک ۱۴۰۴» به‌عنوان یکی از مهم‌ترین گردهمایی‌های تخصصی در حوزه بلاکچین و دارایی‌های دیجیتال، با حضور و حمایت شرکت خدمات ارتباطی رایتل برگزار شد.",
            image: "/images/خبر-فیبر-نوری-میانه.jpg",
            link: "#"
        },
        {
            id: 3,
            date: "۱۴۰۴ مهر ۸",
            title: "رایتل میزبان نخستین جلسه کارگروه هوشمندسازی انرژی شستا",
            desc: "نخستین جلسه کارگروه هوشمندسازی انرژی شستا با حضور نمایندگان هلدینگ‌های تابعه و مدیران فناوری و اطلاعات در ساختمان مرکزی رایتل برگزار شد.",
            image: "/images/شستا-scaled.jpg",
            link: "#"
        },
        {
            id: 4,
            date: "۱۴۰۴ مهر ۸",
            title: "بازدید رایتل از شرکت‌های سیمان صوفیان و کلر پارس",
            desc: " نشست مشترک شرکت خدمات ارتباطی رایتل و شرکت‌های سیمان صوفیان و کلر پارس در تبریز انجام شد.",
                 image: "/images/خبر-فیبر-نوری-میانه.jpg",
            link: "#"
        },
        {            

            id: 5,
            date: "۱۴۰۴ مهر 7",
            title: "سه ماه اینترنت تخفیفی برای مشترکین تازه‌وارد رایتل",
            desc: " شرکت خدمات ارتباطی رایتل به‌منظور خوشامدگویی و در راستای حمایت از مشترکین جدید، از ارائه بسته‌های اینترنت با تخفیف‌های ویژه در سه ماه نخست، خبر داد.",
        image: "/images/خبر-فیبر-نوری-میانه.jpg",
            link: "#"
        },
        {
            id: 6,
            date: "۱۴۰۴ مهر 6",
            title: " رونمایی از سرویس 5G تجاری رایتل با حضور قائم‌مقام وزیر ارتباطات و فناوری اطلاعات و رئیس رگولاتوری در الکامپ ۱۴۰۴",
            desc: "در روز پایانی بیست‌وهشتمین نمایشگاه بین‌المللی الکامپ، سرویس 5G تجاری رایتل با حضور حمید فتاحی، قائم‌مقام وزیر ارتباطات و فناوری اطلاعات و رئیس سازمان تنظیم مقررات و ارتباطات رادیویی رونمایی شد. ",
         image: "/images/خبر-فیبر-نوری-میانه.jpg",
            link: "#"
        }
    ];

    return (
        <section className="max-w-7xl mx-auto py-8" dir="rtl">
            <div className=" mx-auto px-6">

                <h2 className="text-2xl  font-bold text-center  mb-12">
                    رویدادهای رایتلی
                </h2>

                <div className="relative ">


                    <button
                        onClick={scrollLeft}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#e9d2e2] rounded-full shadow-xl flex items-center justify-center text-md text-white hover:bg-[#A72B77] transition"
                    >
                        ←
                    </button>

                    <button
                        onClick={scrollRight}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#e9d2e2] rounded-full shadow-xl flex items-center justify-center text-md text-white hover:bg-[#A72B77] transition"
                    >
                        →
                    </button>


                    <div
                        ref={scrollRef}
                        className="flex  overflow-x-auto gap-6 pb-4 scroll-smooth snap-x snap-mandatory"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {news.map((item, index) => (
                            <div
                                key={index}
                                className="flex-none w-80 md:w-96  rounded-3xl overflow-hidden border border-[#EFF1F2] hover:shadow-lg transition-all duration-300 snap-center"
                            >
                                <div className="relative h-56">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="p-3">
                                    <div className=" bottom-4 right-4  px-4 py-2 rounded-full text-sm font-bold text-[#3F484A]">
                                        {item.date}
                                    </div>
                                    <h3 className="text-md font-bold text-[#191C1D] line-clamp-2 mb-3">
                                        {item.title}
                                    </h3>
                                    <p className="text-[#3F484A] text-sm line-clamp-3 mb-4">
                                        {item.desc}
                                    </p>
                                    <button className="text-[#A72B77] font-bold text-sm  hover:bg-[#e9d2e2] py-3 px-5 rounded-3xl">
                                        اطلاعات بیشتر
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-12">
                    <button className=" px-20 py-2 border-2 border-[#DBE4E6] text-[#A72B77] font-bold rounded-full">
                        نمایش همه اخبار
                    </button>
                </div>
            </div>
        </section>
    );
}
