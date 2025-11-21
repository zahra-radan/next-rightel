
import Image from 'next/image';

export default function HarassmentSteps() {
  const steps = [
    {
      icon: "/images/RightelBranch.svg",
      title: "شما مشترک رایتل می‌توانید با دست داشتن اصل کارت ملی و سند سیم‌کارت خود به یکی از مراکز اصلی ارایه دهنده خدمات رایتل مراجعه نمایید. جهت اطلاع از لیست مراکز اصلی ارایه دهنده این خدمات، به صفحه مراکز امور مشتريان کلیک کنید."
    },
    {
      icon: "/images/Prank-Calling.svg",
      title: "همچنین می‌توانید فرم \"رسیدگی به مزاحمت تلفنی\" را از وب سایت رایتل بارگیری (Download) کرده و پس از تکمیل فرم مربوطه، امضای خود را به تایید یکی از دفاتر اسناد رسمی برسانید. فرم مذکور باید به همراه \"تصمام\" کپی برابر اصل کارت ملی و کپی سند سیم‌کارت به آدرس شرکت رایتل ارسال گردد. جهت دریافت فرم رسیدگی به مزاحمت تلفنی، اینجا کلیک کنید."
    },
    {
      icon: "/images/Compliment.svg",
      title: "در صورتی که مشترکین تلفن ثابت و یا تلفن همراه سایر اپراتورها (غیر رایتل)، قصد شکایت از یکی از شماره های متعلق به رایتل، تحت عنوان مزاحمت تلفنی را داشته باشند، باید موضوع را از طریق اپراتور مربوطه به خود پیگیری نمایند. بدین صورت در این صورت، موضوع از طریق اپراتور مذکور و شرکت رایتل پیگیری خواهد شد."
    }
  ];

  return (
    <section className="w-full py-5 " dir="rtl">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-xl md:text-3xl font-bold text-center text-gray-900 mb-16">
          روش‌های ثبت شکایت به شرح زیر می‌باشد:
        </h2>

        <div className="space-y-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row gap-8 items-start" 
            >
        
              <div className="shrink-0 mx-auto xl:mx-0">
                <div className="w-24 h-24  flex items-center justify-center p-4 ">
                  <Image
                    src={step.icon}
                    alt={`روش ${index + 1}`}
                    width={80}
                    height={80}
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex-1 text-justify sm:px-24 md:px-0">
                <p className=" leading-8 text-gray-700">
                  {step.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}