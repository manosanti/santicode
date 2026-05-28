import type { Dictionary } from "@/i18n";

interface ConnectProps {
  dictionary: Dictionary;
}

export function Connect({ dictionary }: ConnectProps) {
  return (
    <section className="px-8 lg:px-16 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-4">
        {/* Left card */}
        <div className="glass-card rounded-2xl p-8 lg:p-10 flex flex-col justify-between gap-10 min-h-[280px]">
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            {dictionary.connect.title}
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold tracking-wider">
              {dictionary.connect.email}
            </span>
            <div className="w-7 h-7 bg-foreground rounded-full flex items-center justify-center">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className="text-white"
              >
                <path
                  d="M1 11L11 1M11 1H3M11 1V9"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Right card - socials */}
        <div className="rounded-2xl bg-gradient-to-br from-teal-400 to-teal-500 p-8 lg:p-10 flex flex-col items-center justify-center gap-5 min-h-[280px] relative overflow-hidden">
          {/* Follow me pill */}
          <div className="flex items-center gap-2">
            <span className="px-5 py-2 rounded-full border border-white/40 text-white text-sm font-semibold tracking-wider">
              {dictionary.connect.followMe}
            </span>
            <span className="text-2xl">👋🤩</span>
          </div>

          {/* Social pills - scattered layout */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {dictionary.connect.socials.map((social) => (
              <a
                key={social}
                href="#"
                className="px-5 py-2.5 rounded-full border border-white/40 text-white text-sm font-semibold tracking-wider hover:bg-white/20 transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
