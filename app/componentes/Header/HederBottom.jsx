"use client";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
export default function HeaderBottom() {
    const [open, setOpen] = useState(false);

    return (
        <div dir="rtl" className="h-[72px] flex  py-3 md:py-0 px-2 md:px-8 lg:px-12  xl:px-8 items-center pb-3 border-t md:border-b border-t-[#DBE4E6] md:border-b-[#DBE4E6] top-0 z-50 md:border-t-0">
            <div className="max-w-7xl mx-auto  w-full flex items-center  sm:gap-5 lg:gap-10 xl:gap-20">

                <button className="lg:hidden" onClick={() => setOpen(true)}>
                    <Menu size={28} />
                </button>
                <Image src="/images/rightel-logo-fa.svg" className="w-20 md:w-fit"
                    width={100}
                    height={50}
                    alt="logo"/>


                <nav className="hidden lg:flex text-center lg:gap-3 xl:gap-14 text-[15px] font-bold text-gray-700">
                    {[
                        { label: "محصولات", href: "#" },
                        { label: "خدمات و سرگرمی", href: "#" },
                        { label: "طرح ها و پیشنهادها", href: "#" },
                        { label: "ثبت نام و خرید", href: "#" },
                        { label: "رایتل من", href: "#" },
                        { label: "درباره رایتل", href: "/AboutMe" },
                        { label: "پشتیبانی", href: "/Support" },
                    ].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="hover:text-[#A72B77] transition flex items-center gap-1 relative group"
                        >
                            
                            <svg
                                className="w-3 h-3 mt-0.5 font-bold ml-1 transition-transform group-hover:rotate-180"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
            <button className="lg:hidden  btn bg-[#A72B77] text-white rounded-2xl p-5 ml-3 md:ml-0 text-center">ترابرد به رایتل</button>
            <a href="https://my.rightel.ir" className="md:hidden block">
                <Image src="/images/myRightelMobileLogo.svg"
                    width={100}
                    height={50}
                    alt="login-myRightel" />
            </a>


          
            <div
                className={`fixed top-0 right-0 h-full w-64 shadow-2xl p-6 z-50 transform transition-transform ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex justify-between items-center mb-10">
                    <span className="font-bold text-lg">منو</span>
                    <button onClick={() => setOpen(false)}>
                        <X size={28} />
                    </button>
                </div>

                <nav className="flex flex-col gap-6 text-[15px]">
                    <button>خدمات</button>
                    <button>خرید سیم‌کارت</button>
                    <button>تعرفه و بسته‌ها</button>
                    <button>پشتیبانی</button>
                    <button>اپلیکیشن‌ها</button>
                </nav>

                <button className="btn bg-[#7A1FA2] text-white rounded-full w-full mt-10">
                    ورود / ثبت‌نام
                </button>
            </div>
        </div>
    );
}
