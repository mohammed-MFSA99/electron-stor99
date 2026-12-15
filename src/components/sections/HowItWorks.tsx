import { steps } from "@/data/site-content";

export default function HowItWorks() {
  return (
    <section id="how" className="band paper">
      <div className="wrap">
        <h2>كيف يعمل إلكترون؟</h2>
        <div className="relative group/steps">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-1/2 -translate-y-1/2 right-[16.6667%] left-[16.6667%] h-0.5 bg-[#FF6B1A]/40 z-0 pointer-events-none overflow-hidden rounded-full"
          >
            <div className="absolute inset-y-0 right-0 w-0 bg-[#FF6B1A] transition-all duration-500 ease-out group-hover/steps:w-full group-focus-within/steps:w-full" />
          </div>

          <div
            aria-hidden="true"
            className="md:hidden absolute left-1/2 -translate-x-1/2 top-[16.6667%] bottom-[16.6667%] w-0.5 bg-[#FF6B1A]/40 z-0 pointer-events-none overflow-hidden rounded-full"
          />

          <ol className="relative z-10 grid grid-cols-1 md:grid-cols-3 items-stretch gap-6 md:gap-8">
            {steps.map(([title, body], i) => (
              <li
                key={title}
                className="group relative overflow-hidden h-full rounded-[20px] bg-white border border-[#FF6B1A]/40 shadow-[0_10px_25px_-5px_rgba(20,33,61,0.08)] md:border-[#14213D]/12 md:shadow-none p-[clamp(19px,2.4vw,32px)] transition-all duration-300 ease-out md:hover:-translate-y-1 md:hover:border-[#FF6B1A]/40 md:hover:shadow-[0_10px_25px_-5px_rgba(20,33,61,0.08)]"
              >
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute top-0 right-0 bottom-0 w-[4px] bg-[#FF6B1A] origin-top scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-y-100"
                />
                <span
                  aria-hidden="true"
                  className="md:hidden absolute top-0 left-0 right-0 h-[4px] bg-[#FF6B1A]"
                />
                <span className="inline-grid place-items-center w-10 h-10 rounded-full bg-[#14213D] text-white md:bg-[#F2EFE9] md:text-[#14213D] transition-colors duration-300 md:group-hover:bg-[#14213D] md:group-hover:text-white">
                  <span dir="ltr" className="tabular-nums font-bold text-sm">
                    {["01", "02", "03"][i]}
                  </span>
                </span>
                <h3 className="text-[#FF6B1A] md:text-[#14213D] md:group-hover:text-[#FF6B1A] transition-colors duration-300">
                  {title}
                </h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
