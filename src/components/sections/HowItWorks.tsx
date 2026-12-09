import { steps } from "@/data/site-content";

export default function HowItWorks() {
  return (
    <section id="how" className="band paper">
      <div className="wrap">
        <h2>كيف يعمل إلكترون؟</h2>
        <div className="relative group">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-1/2 -translate-y-1/2 right-[16.6667%] left-[16.6667%] h-0.5 bg-[#14213D]/15 z-0 pointer-events-none overflow-hidden rounded-full"
          >
            <div className="absolute inset-y-0 right-0 w-0 bg-[#FF6B1A] transition-all duration-500 ease-out group-hover:w-full group-focus-within:w-full" />
          </div>

          <div
            aria-hidden="true"
            className="md:hidden absolute left-1/2 -translate-x-1/2 top-[16.6667%] bottom-[16.6667%] w-0.5 bg-[#14213D]/15 z-0 pointer-events-none overflow-hidden rounded-full"
          >
            <div className="absolute top-0 inset-x-0 h-0 bg-[#FF6B1A] transition-all duration-500 ease-out group-hover:h-full group-focus-within:h-full" />
          </div>

          <ol className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {steps.map(([title, body], i) => (
              <li
                key={title}
                className="group/card rounded-[18px] border border-[#14213d31] bg-white p-[clamp(19px,2.4vw,32px)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B1A] hover:shadow-md"
              >
                <span className="inline-grid place-items-center w-9 h-9 rounded-full font-bold bg-[#F2EFE9] text-[#14213D] transition-colors duration-300 group-hover/card:bg-[#FF6B1A] group-hover/card:text-[#14213D]">
                  {["١", "٢", "٣"][i]}
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
