import { CLIENT_PROFILES } from '../data/catalog';

interface VisionAndTradeSectionProps {
  selectedClientRole: string;
  onSelectClientRole: (role: string) => void;
}

export function VisionAndTradeSection({
  selectedClientRole,
  onSelectClientRole,
}: VisionAndTradeSectionProps) {
  return (
    <section id="vision" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
      {/* Vision & Mission Obsidian Panel */}
      <div className="lg:col-span-7 rounded-xl bg-[#0B0B0D] text-white border border-zinc-800 p-5 sm:p-gutter-xl shadow-[0_24px_48px_-14px_rgba(10,10,11,0.35)] flex flex-col justify-between gap-gutter-lg sm:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-zinc-400">
            Our Vision &amp; Mission
          </span>
          <h2 className="font-headline text-headline-lg text-white text-balance">
            Bringing quality materials and customised craft together
          </h2>
          <p className="font-body text-body-lg text-zinc-300 text-pretty">
            Our vision is to become a preferred destination for premium furnishing, customised furniture, and modern flooring solutions—backed by customer-focused service that enhances every space.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-white/15">
          <div className="rounded-lg bg-[#161619] p-gutter-md border border-white/10 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-white">Our Vision</span>
            <p className="font-body text-body-md text-zinc-300">
              To become a preferred destination for premium furnishing, customised furniture and modern flooring solutions.
            </p>
          </div>
          <div className="rounded-lg bg-[#161619] p-gutter-md border border-white/10 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-white">Our Mission</span>
            <p className="font-body text-body-md text-zinc-300">
              To bring together quality materials, customised solutions, attractive designs and customer-focused service to enhance every space.
            </p>
          </div>
        </div>
      </div>

      {/* Who We Serve — Obsidian Panel */}
      <div
        id="trade"
        className="lg:col-span-5 rounded-xl bg-[#0B0B0D] text-white border border-zinc-800 p-5 sm:p-gutter-xl shadow-[0_24px_48px_-14px_rgba(10,10,11,0.35)] flex flex-col gap-gutter-md"
      >
        <div>
          <span className="font-label text-label-sm uppercase text-zinc-400 block mb-gutter-xs">
            Who We Serve
          </span>
          <h2 className="font-headline text-headline-md text-white">
            Built for homes &amp; trade
          </h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-gutter-sm">
          {CLIENT_PROFILES.map((profile) => {
            const isSelected = selectedClientRole === profile.id;
            return (
              <li key={profile.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelectClientRole(profile.id);
                    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`w-full flex items-center justify-between gap-gutter-md rounded-md px-gutter-md py-gutter-sm border transition duration-150 text-left cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#0A0A0B] border-white shadow-sm'
                      : 'bg-[#161619] text-white border-white/10 hover:border-white/35 hover:bg-[#1E1E22]'
                  }`}
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span
                      className={`material-symbols-outlined text-[20px] shrink-0 ${
                        isSelected ? 'text-[#0A0A0B]' : 'text-white'
                      }`}
                      aria-hidden="true"
                    >
                      {profile.icon}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`font-title text-title-md block truncate ${
                          isSelected ? 'text-[#0A0A0B]' : 'text-white'
                        }`}
                      >
                        {profile.label}
                      </span>
                      <span
                        className={`font-body text-xs block truncate ${
                          isSelected ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {profile.note}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[16px] shrink-0 ${
                      isSelected ? 'text-[#0A0A0B]' : 'text-zinc-400'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected ? 'check_circle' : 'arrow_forward'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
