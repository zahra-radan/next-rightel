"use client";

import Image from "next/image";

export default function SpecialOffers() {
    const offers = [
        {
            id: 1,
            title: "اپلیکیشن رایتل من",
            subtitle: "با نصب اپ رایتل من ۵ گیگ اینترنت هدیه دریافت کنید",
            buttonText: "اطلاعات بیشتر",
            image: "/images/700x447-MyRightel-1.jpg",
        },
        {
            id: 2,
            title: "سیم‌کارت‌های طرح X",
            subtitle: "پُرگُیک‌ترین سیم‌کارت کشور!",
            buttonText: "اطلاعات بیشتر",

            image: "/images/Special-Offer-1400-600-سیم-کارت-دائمی.jpg",
        },

        {
            id: 3,
            title: "اینترنت رو رایگان کن!",
            subtitle: "۱۰ گیگابایت اینترنت رایگان برای معرفی هر دوست",
            buttonText: "اطلاعات بیشتر",
            image: "/images/600x1400-Friends-1.jpg",

        },
    ];

    return (
        <section className="w-full max-w-7xl mx-auto px-4 py-12" dir="rtl">
            <div>
                <h2 className="text-md md:text-xl font-bold text-center text-[#902070] mb-5">
                    پیشنهادهای ویژه
                </h2>
                <div className="flex flex-col md:flex-row justify-center items-center mb-6 ">
                    <div className="px-2 py-2 bg-[#e9e1e8] text-[#A72B77] rounded-s-2xl border-b-4 border-b-[#A72B77]  w-40">
                        <h3 className="text-center font-bold">ویژه</h3>
                    </div>
                    <div className="px-2 py-3 bg-[#EFF1F2] text-[#3F484A] rounded-e-2xl w-40 ">
                        <h3 className="text-center text-sm font-bold"> خدمات ارتباطی نوین</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">


                <OfferCard offer={offers[0]} large />


                <div className="space-y-6">
                    <OfferCard offer={offers[1]} />
                    <OfferCard offer={offers[2]} />
                </div>

            </div>
        </section>
    );
}
function OfferCard({ offer, large }) {
    if (large) {
        return <VerticalCard offer={offer} />;
    }
    return <HorizontalCard offer={offer} />;
}


function VerticalCard({ offer }) {
    return (
        <div className="md:bg-[#A72B77]  md:shadow-xl rounded-2xl overflow-hidden flex flex-col">
            {/* متن */}
            <div className="p-6 bg-[#dbe4e680] text-center">
                <h3 className="font-bold text-[#3C0028]  md:text-xl">{offer.title}</h3>
                <p className="text-[#3C0028] mt-2">{offer.subtitle}</p>
                <button className="hidden md:flex mt-4 px-7 font-bold py-3 bg-[#A72B77] text-white rounded-full text-sm cursor-pointer mx-auto">
                    {offer.buttonText}
                </button>
            </div>


            <div className="relative w-full h-full">
                <Image src={offer.image} fill className="object-cover static! md:absolute" alt={offer.title} />
            </div>
        </div>
    );
}
function HorizontalCard({ offer }) {
    return (
        <div className="bg-white relative rounded-2xl overflow-hidden flex flex-row-reverse items-center h-[150px] md:h-[200px] lg:h-[300px]">
            <div className="relative w-full h-full">
                <Image src={offer.image} fill className="object-cover" alt={offer.title} />
            </div>

            <div className="absolute p-2 md:p-6 lg:p-12  flex flex-col justify-center items-start right-0">
                <h3 className="font-bold text-white lg:text-3xl mb-4">{offer.title}</h3>
                <p className="text-white mb-4">{offer.subtitle}</p>

                <button className="hidden md:flex mt-4 px-7 font-bold py-3 bg-[#A72B77] text-white rounded-full text-sm cursor-pointer">
                    {offer.buttonText}
                </button>
            </div>




        </div>
    );
}

