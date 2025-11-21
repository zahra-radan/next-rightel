import Image from "next/image";

export default function HeaderTOP() {
    return (
        <div dir="rtl" className="max-w-7xl py-4 md:py-8 mx-auto">
            <div className="  flex justify-between items-center px-2 md:px-8 xl:px-0 lg:px-12 gap-6 text-sm text-gray-600">
                <button className="btn bg-transparent text-[#3F484A] text-sm border-[#e5e5e5] rounded-3xl">
                    <svg className="h-[1em] opacity-50 text-gray-800" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </g>
                    </svg>
                    مشترک های سازمانی
                </button>
                <div className="flex items-center gap-4">
                   <div>
                     <label dir="ltr" className="input flex items-center border-0 bg-transparent lg:bg-white lg:rounded-2xl lg:hover:w-sm lg:hover:border">
                        <svg className="h-[1em] opacity-50 text-black text-lg font-bold" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" required className="w-0 "/>
                    </label>
                   </div>
                    <span className="vertical-border font-bold">|</span>
                    <a lang="en-US" hreflang="en-US" href="//www.rightel.ir/en/home" className="font-bold">EN</a>
                    <a href="https://my.rightel.ir" className="hidden md:block">
                        <Image src="/images/myRightelDesktoplogo.svg" 
                               width={100} 
                               height={50} 
                               alt="login-myRightel" />
                    </a>
                    <button className="hidden lg:flex btn bg-[#A72B77] text-white rounded-2xl p-5">ترابرد به رایتل</button>
                </div>
            </div>
        </div>
    );
}
