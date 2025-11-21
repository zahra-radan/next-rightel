
import Image from 'next/image';

export default function HarassmentHero() {
    return (
        <section className="w-full bg-linear-to-b" dir="rtl">
            <div className="w-full h-44 bg-[#b0257b]"></div>
            <div dir="rtl" className="w-full text-sm text-gray-600 font-bold mb-6 px-5 sm:px-24  py-3 flex gap-2 bg-[#eff1f2]">
                <span>رایتل</span>
                <span>/</span>
                <span className="text-[#b0257b]">رسیدگی به مزاحمت تلفنی</span>
            </div>
            <div className="max-w-7xl mx-auto">
                <div className="w-full flex flex-col xl:flex-row  justify-between items-center">
                    <div className="text-[#a72b77] space-y-6 px-5 sm:px-24 xl:px-0">
                        <h1 className="text:2xl xl:text-4xl  font-bold leading-tight">
                            رسیدگی به مزاحمت تلفنی
                        </h1>
                        <p className="text-md  leading-relaxed text-[#3f484a]">
                            چنانچه مشترک رایتل مورد مزاحمت تلفنی قرارگیرد، می‌تواند با درخواست کتبی و یا از طریق خود خدمت ثبت شکایت اقدام نماید.
                        </p>
                    </div>

                    <div className="flex justify-center lg:justify-end">
                        <Image
                            src="/images/Call-Support.png"
                            alt="رسیدگی به مزاحمت تلفنی"
                            width={500}
                            height={400}
                            className="drop-shadow-2xl"
                            priority
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}