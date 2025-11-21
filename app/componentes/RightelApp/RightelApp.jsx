
import Image from 'next/image';

export default function RightelApp() {
    return (
        <section className="relative max-w-7xl py-6 lg:py-24 overflow-hidden" dir="rtl">
            <div className="mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-center sm:items-start gap-12 ">


                    <div className="text-center sm:text-right space-y-8 xl:w-[60%] px-3 l:px-0">
                        <h2 className="text-2xl lg:text-4xl  font-bold  leading-tight">
                            اپلیکیشن رایتل من
                        </h2>

                        <p className="text-md text-gray-700 leading-relaxed">
                            نرم افزار همراه رایتل با قابلیت های متنوع و هیجان انگیز
                        </p>

                        <p className="text-lg xl:text-2xl  font-semibold text-[#3F484A]">
                            مدیریت حساب، پرداخت قبض، خرید بسته و ...
                        </p>

                       
                        <div className="flex-col sm:flex-row  justify-center sm:justify-start">
                             <button className="md:hidden w-50 mt-4 px-7 font-bold py-3 bg-transparent border border-black rounded-full text-sm cursor-pointer sm:ml-2">
                                 دانلود اپلیکیشن
                            </button>
                            <button className="w-50 mt-4 px-7 font-bold py-3 bg-[#A72B77] text-white rounded-full text-sm cursor-pointer">
                                اطلاعات بیشتر
                            </button>
                            
                        </div>

                      
                        <div className="hidden  md:flex  justify-center lg:justify-start gap-6 mt-10">
                          
                            <div className=" bg-gray-100 px-6 py-4 rounded-2xl hover:shadow-xl hover:border">
                                <Image
                                    src="/images/myrightel.svg"
                                    alt="مایکت"
                                    width={200}
                                    height={48}
                                />

                            </div>

                         
                            <div className=" bg-gray-100 px-6 py-4 rounded-2xl hover:shadow-xl hover:border">
                                <Image
                                    src="/images/ios.svg"
                                    alt="App Store"
                                    width={200}
                                    height={48}
                                />

                            </div>

                        
                            <div className=" bg-gray-100 px-6 py-4 rounded-2xl hover:shadow-xl hover:border ">
                                <Image
                                    src="/images/android.svg"
                                    alt="Google Play"
                                    width={200}
                                    height={48}
                                />

                            </div>
                        </div>
                    </div>
                    <div className='flex relative  md:w-[50%] mx-auto md:mx-0'>
                        <div className='bg-[#EFF1F2] h-[477.5px]  lg:w-[256.5px] absolute rounded-2xl top-5'></div>
                        <div className=" w-full max-w-lg">
                            <Image
                                src="/images/1080.png"
                                alt="اپلیکیشن رایتل من"
                                width={600}
                                height={800}
                                className="md:drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}