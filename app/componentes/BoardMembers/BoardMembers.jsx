
import Image from 'next/image';

export default function BoardMembers() {
  const members = [
    {
      name: "محمدرضا حمیدی",
      position: "عضو هیئت مدیره",
      image: "/images/دکتر-حمیدی-copy-e1726658285316.jpg"
    },
    {
      name: "محمدصادق کریمی مهرآبادی",
      position: "عضو موظف هیئت مدیره",
       image: "/images/دکتر-کریمی-معرفی-وبسایت-copy-e1726658217349.jpg"
    },
    {
      name: "حسین ملازاده",
      position: "مدیرعامل و نایب رئیس هیئت مدیره",
      image: "/images/دکتر-ملازاده-معرفی-وبسایت-copy-e1726657981560.jpg"
    }
  ];

  return (
    <section className="w-full py-5  bg-gray-50" dir="rtl">
      <div className="max-w-7xl mx-auto">

    
        <h2 className="text-2xl  font-bold text-center  mb-16">
          اعضای هیئت مدیره
        </h2>
        <div className="w-full flex flex-col xl:flex-row justify-center items-center gap-10">
          {members.map((member, index) => (
            <div
              key={index}
              className="group cursor-pointer mx-auto w-[280px] h-[350px] sm:w-[450px]  md:w-[600px] lg:w-[790px] lg:h-[500px] xl:h-[350px] xl:w-[400px] "
            >
              <div className="bg-white  xl:w-[400px] xl:h-[350px] p-5 rounded-3xl overflow-hidden shadow-md">
               
                <div className="relative rounded-3xl mx-auto  h-44 md:h-56 lg:h-96 xl:h-56 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <div className="p-5 text-center bg-white">
                  <h3 className="text-sm font-bold text-[#666666]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#666666]">
                    {member.position}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full md:mt-16 space-y-10 px-5 sm:px-20 xl:px-24">
          <div>
            <h3 className="w-full  md:text-xl text-right font-bold mb-4">
              چشم‌انداز شرکت تا افق ۱۴۰۴ (VISION)
            </h3>
            <p className="w-full  md:text-md text-right text-gray-700 leading-relaxed">
توسعه‏ زندگی و کسب و کار دیجیتالی و متمایز در ارائه‏ خدمات ارتباطی.

            </p>
          </div>

          <div>
            <h3 className="w-full  md:text-xl text-right font-bold mb-4">
              ماموریت شرکت (MISSION)
            </h3>
            <p className="w-full  md:text-md text-gray-700   leading-relaxed">
حضور تأثیرگذار در صنعت تلکام و نفوذ در بازار با استفاده از فناوری‌های نوین فاوا (ICT) و مشارکت‌‏های چندجانبه با اتکا به توان داخلی و پوشش گسترده شبکه، رسالت شرکت خدمات ارتباطی رایتل است.

            </p>
          </div>
           <div>
            <h3 className="w-full  md:text-xl text-right font-bold mb-4">
             شعار (SLOGAN)

            </h3>
            <p className="w-full  md:text-md text-gray-700   leading-relaxed">
همراه هوشمند            </p>
          </div>
        </div>
    </section>
  );
}