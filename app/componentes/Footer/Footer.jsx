
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="w-full bg-gray-100  pt-12  mt-20">
            <div className="max-w-[1400px] mx-auto" dir='rtl'>


                <div className="bg-[#DBE4E6] backdrop-blur-sm rounded-2xl py-4 w-[245px] sm:w-[500px] lg:py-8  lg:w-[900px] 
                xl:w-[1400px] mx-auto mb-12 shadow-lg flex flex-col  xl:flex-row justify-between sm:items-start sm:pr-8 md:pr-0 md:items-center px-8 ">
                    <div className='flex flex-col lg:flex-row  items-center lg:gap-50 xl:gap-10 lg:mb-8 xl:mb-0'>
                        <div className='flex  gap-2 mb-8 lg:mb-0'>
                            <div className="flex items-center gap-4">
                                <Image
                                    src="/images/Leading-element.svg"
                                    alt="رایتل"
                                    width={20}
                                    height={20}
                                    className="drop-shadow-md"
                                />
                            </div>
                            <h3 className="font-bold text-[#191C1D] text-sm">
                                تماس با ما
                            </h3>
                        </div>
                        <h3 className="text-sm font-bold text-[#191C1D] mb-8 lg:mb-0">
                            از خطوط رایتل: ۲۰۰
                        </h3>
                        <p className="text-sm font-bold text-[#191C1D] mb-8 lg:mb-0">از سایر خطوط : ۰۹۲۰۲۰۰۰۰۰۰ </p>
                    </div>

                    <div className='flex flex-col  lg:flex-row lg:items-center justify-between lg:gap-[420px] xl:gap-5 '>
                        <div className=' flex items-center lg:justify-center gap-2 mb-8 lg:mb-0'>
                            <div>
                                <Image
                                    src="/images/Leading-element-1.svg"
                                    alt="رایتل"
                                    width={20}
                                    height={20}
                                    className="drop-shadow-md"
                                />
                            </div>
                            <h3 className="text-sm font-bold text-[#191C1D]">نمایندگان فروش و خدمات</h3>
                        </div>
                        <div className=' flex items-center lg:justify-center gap-2 mb-8 lg:mb-0'>
                            <div >
                                <Image
                                    src="/images/Leading-element-2.svg"
                                    alt="رایتل"
                                    width={20}
                                    height={20}
                                    className="drop-shadow-md"
                                />
                            </div>
                            <h3 className="text-sm font-bold text-[#191C1D]">نمایندگان فروش و خدمات</h3>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col-reverse lg:flex-row-reverse justify-between items-center gap-5 mx-2 xl:px-8">

                    <div className='md:h-[372px] w-full  lg:w-[344px]'>
                        <h3 className="font-bold text-md mx-2 sm:mx-20 lg:mx-0 text-gray-900 mb-4 border-b border-b-gray-400 pb-3"> رایتل در شبکه های اجتماعی  </h3>
                        <div className="flex gap-4 mb-14 mx-2 sm:mx-20 lg:mx-0">
                            {[
                                { src: "/images/reader.svg", alt: "اینستاگرام" },
                                { src: "/images/twitter.svg", alt: "توییتر" },
                                { src: "/images/linkedin.svg", alt: "لینکدین" },
                                { src: "/images/instagram.svg", alt: "یوتیوب" },
                                { src: "/images/aparat.svg", alt: "آپارات" },
                                { src: "/images/soroush.svg", alt: "تلگرام" },
                                { src: "/images/Robika.svg", alt: "واتساپ" },
                                { src: "/images/Gap.svg", alt: "اینماد" },
                                { src: "/images/virasty.svg", alt: "واتساپ" }

                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className=" "
                                >
                                    <Image
                                        src={social.src}
                                        alt={social.alt}
                                        width={24}
                                        height={24}
                                        className="object-contain"
                                    />
                                </a>
                            ))}
                        </div>
                        <div className="mx-auto">
                            <div className="flex items-center justify-center gap-8">
                                <Image src="/images/namad1.svg" alt="تامین" width={100} height={100} />
                                <Image src="/images/namad2.svg" alt="توسعه ارتباطات" width={120} height={100} />
                            </div>
                        </div>
                    </div>

                    <div className='lg:h-[372px] w-full lg:w-[344px] '>
                        <h3 className="font-bold text-md mx-2 sm:mx-20 lg:mx-0 text-gray-900 mb-1  border-b border-b-gray-400 pb-5 flex justify-between items-center"> درگاه های مرتبط<svg
                                className="w-4 h-4 font-bold lg:hidden"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg></h3>
                        <ul className="hidden lg:block space-y-3 text-gray-600">
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block text-sm font-bold transition">شرکت سرمایه‌گذاری تامین اجتماعی (شستا)</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block text-sm font-bold transition">سامانه حریم خصوصی شرکت سرمایه‌گذاری تامین اجتماعی</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block text-sm font-bold transition">سامانه اخبار و گزارشات رایتل</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block text-sm font-bold transition">سازمان تنظیم مقررات و ارتباطات رادیویی</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block text-sm font-bold transition">استعلام تعداد خطوط مشترک</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block text-sm font-bold transition">سامانه پادکست رایتل</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block text-sm font-bold transition">سامانه دسترسی آزاد به اطلاعات</a></li>
                        </ul>
                    </div>
                    <div className='lg:h-[372px] w-full lg:w-[344px]'>
                        <h3 className="font-bold text-md mx-2 sm:mx-20 lg:mx-0 text-gray-900 mb-1 border-b border-b-gray-400 pb-5 flex justify-between items-center">دسترسی سریع<svg
                                className="w-4 h-4 font-bold lg:hidden"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg></h3>
                        <ul className="hidden lg:block space-y-3 text-gray-600">
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block  transition text-sm font-bold ">ورود به رایتل من</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block  transition text-sm font-bold ">استعلام وضعیت سیم‌کارت</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block  transition text-sm font-bold ">پرداخت قبض</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block  transition text-sm font-bold ">نقشه پوشش</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block  transition text-sm font-bold ">رهگیری مرسوله پستی</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block  transition text-sm font-bold ">ارتباط با تامین کنندگان</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block  transition text-sm font-bold ">سنجش مصرف اینترنت</a></li>
                        </ul>
                    </div>
                    <div className='lg:h-[372px] w-full lg:w-[344px]'>
                        <h3 className="font-bold text-md mx-2 sm:mx-20 lg:mx-0  text-gray-900 mb-1 border-b border-b-gray-400 pb-5 flex justify-between items-center">محصولات و خدمات<svg
                                className="w-4 h-4 font-bold lg:hidden"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg></h3>
                        <ul className="hidden lg:block space-y-3 text-gray-600">
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block transition text-sm font-bold">خرید بسته اینترنتی</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block transition text-sm font-bold">خرید شارژ</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block transition text-sm font-bold">خدمات دیتاسنتر</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block transition text-sm font-bold">تعرفه‌ها</a></li>
                            <li><a href="#" className="hover:text-[#A72B77] hover:bg-gray-300 hover:p-2 hover:rounded-2xl block transition text-sm font-bold">خدمات سازمانی</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="w-full  mx-auto border-gray-300  py-3 text-center text-gray-600 bg-[#DBE4E6] text-sm ">
                <p>کلیه حقوق مادی و معنوی این وب‌سایت متعلق به شرکت خدمات ارتباطی رایتل می‌باشد © ۱۴۰۴ - تمامی حقوق محفوظ است.</p>
            </div>
        </footer>
    );
}