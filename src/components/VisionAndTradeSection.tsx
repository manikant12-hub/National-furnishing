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
      {/* Vision & Mission Obsidian Onyx Panel */}
      <div className="lg:col-span-7 rounded-[10px] bg-[#141619] text-[#FFFFFF] border border-[#B3B4BD]/30 p-5 sm:p-gutter-xl shadow-[0_24px_48px_-14px_rgba(20,22,25,0.42)] flex flex-col justify-between gap-gutter-lg sm:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-[#93A4FF]">
            Our Vision &amp; Mission
          </span>
          <h2 className="font-headline text-headline-lg text-[#FFFFFF] text-balance">
            Bringing quality materials and customised craft together
          </h2>
          <p className="font-body text-body-lg text-[#D5D7E0] text-pretty">
            Our vision is to become a preferred destination for premium furnishing, customised furniture, and modern flooring solutions—backed by customer-focused service that enhances every space.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-[#B3B4BD]/25">
          <div className="rounded-[10px] bg-[#2C2E3A] p-gutter-md border border-[#B3B4BD]/25 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-[#93A4FF]">Our Vision</span>
            <p className="font-body text-body-md text-[#F4F5F8]">
              To become a preferred destination for premium furnishing, customised furniture and modern flooring solutions.
            </p>
          </div>
          <div className="rounded-[10px] bg-[#2C2E3A] p-gutter-md border border-[#B3B4BD]/25 flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-[#93A4FF]">Our Mission</span>
            <p className="font-body text-body-md text-[#F4F5F8]">
              To bring together quality materials, customised solutions, attractive designs and customer-focused service to enhance every space.
            </p>
          </div>
        </div>
      </div>

      {/* Who We Serve — Midnight Indigo Sapphire Panel */}
      <div
        id="trade"
        className="lg:col-span-5 rounded-[10px] bg-[#050A44] text-[#FFFFFF] border border-[#B3B4BD]/30 p-5 sm:p-gutter-xl shadow-[0_24px_48px_-14px_rgba(5,10,68,0.45)] flex flex-col gap-gutter-md"
      >
        <div>
          <span className="font-label text-label-sm uppercase text-[#93A4FF] block mb-gutter-xs">
            Who We Serve
          </span>
          <h2 className="font-headline text-headline-md text-[#FFFFFF]">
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
                  className={`min-h-[52px] w-full flex items-center justify-between gap-gutter-md rounded-[10px] px-gutter-md py-gutter-sm border transition duration-300 text-left cursor-pointer ${
                    isSelected
                      ? 'bg-[#F9FAFC] text-[#141619] border-[#F9FAFC] shadow-sm'
                      : 'bg-[#141619]/75 text-[#FFFFFF] border-[#B3B4BD]/25 hover:border-[#93A4FF] hover:bg-[#2C2E3A]'
                  }`}
                >
                  <div className="flex items-center gap-gutter-md min-w-0">
                    <span
                      className={`material-symbols-outlined text-[20px] shrink-0 ${
                        isSelected ? 'text-[#0A21C0]' : 'text-[#93A4FF]'
                      }`}
                      aria-hidden="true"
                    >
                      {profile.icon}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`font-title text-title-md block truncate ${
                          isSelected ? 'text-[#141619]' : 'text-[#FFFFFF]'
                        }`}
                      >
                        {profile.label}
                      </span>
                      <span
                        className={`font-body text-xs block truncate ${
                          isSelected ? 'text-[#4C4F5E]' : 'text-[#B3B4BD]'
                        }`}
                      >
                        {profile.note}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[16px] shrink-0 ${
                      isSelected ? 'text-[#127749]' : 'text-[#B3B4BD]'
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
