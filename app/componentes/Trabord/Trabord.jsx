// components/HeroBanner.jsx
import Image from 'next/image';

export default function Trabord() {
  return (
    <section className="relative max-w-7xl mx-auto py-10 sm:py-32 sm:mb-20 overflow-hidden rounded-2xl shadow-2xl">
      
    
      <div className="absolute inset-0">
        <Image
          src="/images/Bg-mnp-1.jpg"
          alt="ترابرد شماره به رایتل"
          fill
          className="object-cover"
          priority
          unoptimized
        />
      </div>


      <div className="relative z-10  md:h-full flex flex-col md:flex-row items-center justify-between px-8 md:px-16 lg:px-24   mx-auto">

    
        <div className="text-white text-center md:text-right max-w-md xl:max-w-xl">
          <h1 className="text-xl  lg:text-3xl font-bold drop-shadow-2xl leading-tight">
            ترابرد شماره به رایتل
          </h1>

          <p className="mt-6 text-md  drop-shadow-lg leading-relaxed">
            شما می‌توانید از طریق این سامانه نسبت به ثبت درخواست ترابرد شماره تلفن همراه خود به رایتل اقدام نمایید. پس از ثبت نام و تکمیل فرآیند ترابرد، امکان بهره‌مندی از خدمات نوین ارتباطی رایتل برای شما فراهم می‌گردد.
          </p>

          <div className="hidden mt-10 sm:flex flex-col sm:flex-row gap-6 justify-center md:justify-end">
              <a
              href="#"
              className="px-8 py-2 bg-transparent text-white border border-[#b90064]font-bold rounded-full text-sm backdrop-blur-sm hover:bg-[#b90064]"
            >
              راهنمای ترابرد شماره
            </a>
            <a
              href="#"
              className="px-8 py-2 bg-lime-400 text-black font-bold rounded-full text-sm shadow-lg hover:bg-lime-300 transition"
            >
              درخواست ترابرد شماره
            </a>
          
          </div>
        </div>
      </div>
    </section>
  );
}