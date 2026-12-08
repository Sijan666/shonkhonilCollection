import Image from "next/image";

const memberPerks = [
  "Early access to new atelier collections",
  "Personalized styling and fitting notes",
  "Exclusive member rewards and occasions",
];

export default function AuthShowcasePanel({ children }) {
  return (
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-[#e2e8f0] bg-white shadow-[0_24px_70px_-28px_rgba(9,27,54,0.28)] lg:grid-cols-2">
      <aside className="relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#091b36] p-6 text-white sm:min-h-[360px] sm:p-9 lg:min-h-[640px] lg:p-10">
        <Image
          src="/images/sections/collection-editorial.png"
          alt="Shonkhonil couture from the atelier"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#091b36]/65 via-[#091b36]/70 to-[#091b36]"
        />

        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full border border-white/40 bg-white/10 text-[#bfeeff]">
            <svg
              aria-hidden="true"
              className="size-7"
              fill="none"
              viewBox="0 0 32 32"
            >
              <path
                d="M16 3.5 26 7v8.2c0 6.1-4.1 10.8-10 13.3-5.9-2.5-10-7.2-10-13.3V7l10-3.5Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M16 9v14M10.5 13.5h11M11.5 18.5h9"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
              />
            </svg>
          </span>
          <div>
            <p className="text-[17px] font-semibold tracking-[0.08em]">
              SHONKHONIL
            </p>
            <p className="text-[10px] tracking-[0.2em] text-white/70 uppercase">
              The Atelier Circle
            </p>
          </div>
        </div>

        <div className="mt-12 max-w-md">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8de1fb] uppercase">
            Woven with heritage
          </p>
          <h2 className="mt-3 text-[28px] font-semibold leading-tight sm:text-[36px]">
            A more personal way to experience the atelier.
          </h2>
          <p className="mt-3 text-[13px] leading-6 text-white/75">
            Join a community shaped by Bangladeshi craft, thoughtful design, and
            timeless occasionwear.
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {memberPerks.map((perk) => (
              <li
                className="flex items-start gap-3 text-[12px] leading-5 text-white/90"
                key={perk}
              >
                <span
                  aria-hidden="true"
                  className="mt-1 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#2796b4] text-[10px]"
                >
                  ✓
                </span>
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <section className="flex min-w-0 flex-col justify-center p-5 sm:p-9 lg:p-11">
        {children}
      </section>
    </div>
  );
}
