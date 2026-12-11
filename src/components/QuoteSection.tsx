import { FormEvent, useState } from 'react';
import { SwatchOption } from '../data/catalog';

export interface SubmittedQuote {
  id: string;
  projectName: string;
  email: string;
  clientRole: string;
  inquiryFocus: string;
  swatches: SwatchOption[];
  submittedAt: string;
  mode?: 'quote' | 'consultation';
  visitType?: 'Showroom Visit' | 'Online Video Consultation';
  preferredDate?: string;
}

interface QuoteSectionProps {
  selectedClientRole: string;
  onClientRoleChange: (role: string) => void;
  inquiryFocus: string;
  onInquiryFocusChange: (focus: string) => void;
  selectedSwatches: SwatchOption[];
  onRemoveSwatch: (swatchId: string) => void;
  submittedQuotes: SubmittedQuote[];
  onQuoteSubmitted: (quote: SubmittedQuote) => void;
}

const FOCUS_OPTIONS = [
  'Fabrics',
  'Custom Sofas',
  'Mattresses',
  'Premium Vinyl Flooring',
];

const VISIT_OPTIONS: ('Showroom Visit' | 'Online Video Consultation')[] = [
  'Showroom Visit',
  'Online Video Consultation',
];

export function QuoteSection({
  selectedClientRole,
  onClientRoleChange,
  inquiryFocus,
  onInquiryFocusChange,
  selectedSwatches,
  onRemoveSwatch,
  submittedQuotes,
  onQuoteSubmitted,
}: QuoteSectionProps) {
  const [deskMode, setDeskMode] = useState<'quote' | 'consultation'>('quote');
  const [visitType, setVisitType] = useState<'Showroom Visit' | 'Online Video Consultation'>('Showroom Visit');
  const [preferredDate, setPreferredDate] = useState('');
  const [projectName, setProjectName] = useState('');
  const [email, setEmail] = useState('');
  const [justSubmittedId, setJustSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!projectName.trim() || !email.trim()) return;

    const refId = `${deskMode === 'consultation' ? 'NFV' : 'NF'}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newQuote: SubmittedQuote = {
      id: refId,
      projectName: projectName.trim(),
      email: email.trim(),
      clientRole: selectedClientRole,
      inquiryFocus,
      swatches: [...selectedSwatches],
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: deskMode,
      ...(deskMode === 'consultation'
        ? {
            visitType,
            preferredDate: preferredDate || 'Next Available Slot',
          }
        : {}),
    };

    onQuoteSubmitted(newQuote);
    setJustSubmittedId(refId);
    setProjectName('');
    setEmail('');
    setPreferredDate('');
  };

  return (
    <section
      id="quote"
      className="rounded-xl bg-white border border-zinc-200 p-5 sm:p-gutter-xl shadow-[0_20px_44px_-14px_rgba(10,10,11,0.08)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-sm uppercase text-zinc-500">
              Showroom &amp; Trade Desk
            </span>
            <div
              role="tablist"
              aria-label="Desk mode"
              className="inline-flex rounded-full bg-zinc-100 p-1 border border-zinc-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={deskMode === 'quote'}
                onClick={() => setDeskMode('quote')}
                className={`px-3 py-1 rounded-full font-label text-[11px] uppercase transition cursor-pointer whitespace-nowrap ${
                  deskMode === 'quote'
                    ? 'bg-[#0A0A0B] text-white'
                    : 'text-zinc-600 hover:text-[#0A0A0B]'
                }`}
              >
                Material Quote
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={deskMode === 'consultation'}
                onClick={() => setDeskMode('consultation')}
                className={`px-3 py-1 rounded-full font-label text-[11px] uppercase transition cursor-pointer whitespace-nowrap ${
                  deskMode === 'consultation'
                    ? 'bg-[#0A0A0B] text-white'
                    : 'text-zinc-600 hover:text-[#0A0A0B]'
                }`}
              >
                Book Consultation
              </button>
            </div>
          </div>

          <h2 className="font-headline text-headline-lg text-[#0A0A0B] text-balance">
            {deskMode === 'consultation'
              ? 'Schedule a showroom visit or design consultation'
              : 'Start a custom sofa or material quote'}
          </h2>
          <p className="font-body text-body-md text-zinc-600 text-pretty">
            {deskMode === 'consultation'
              ? 'Meet our material specialists in our Hubli showroom or online to review fabric drape, custom sofa sizing, mattress comfort profiles, and vinyl flooring boards.'
              : 'Share your project name and email to receive tailored pricing, custom dimensions, or physical upholstery and vinyl flooring swatches from our Hubli showroom.'}
          </p>

          <address className="not-italic mt-1 rounded-lg bg-zinc-50 border border-zinc-200 px-3.5 py-3 flex items-start gap-2.5 text-xs text-zinc-700">
            <span className="material-symbols-outlined text-[18px] text-[#0A0A0B] shrink-0 mt-0.5" aria-hidden="true">
              location_on
            </span>
            <div className="min-w-0">
              <span className="font-label text-[10px] uppercase tracking-wider text-zinc-500 block">
                Showroom Address · Hubli
              </span>
              <span className="font-title font-semibold text-[#0A0A0B] block">
                Anchatgeri Oni, Near Moorusavir Math Rd, Hubli, Karnataka
              </span>
            </div>
          </address>

          {selectedSwatches.length > 0 && (
            <div className="mt-2 pt-3 border-t border-zinc-200 flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-[#0A0A0B]">
                Attached Swatches ({selectedSwatches.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedSwatches.map((sw) => (
                  <span
                    key={sw.id}
                    className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 border border-zinc-200 px-2 py-1 text-xs text-[#0A0A0B]"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <span className="font-medium">{sw.name}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveSwatch(sw.id)}
                      aria-label={`Remove ${sw.name}`}
                      className="text-zinc-500 hover:text-[#0A0A0B] ml-0.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        close
                      </span>
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {submittedQuotes.length > 0 && (
            <div className="mt-2 pt-3 border-t border-zinc-200 flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-zinc-500">
                Recent Desk Inquiries
              </span>
              <ul className="flex flex-col gap-1.5">
                {submittedQuotes.slice(0, 2).map((q) => (
                  <li
                    key={q.id}
                    className="rounded-md bg-zinc-50 border border-zinc-200 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-mono font-medium text-[#0A0A0B] mr-2 tabular-nums">{q.id}</span>
                      <span className="font-semibold text-zinc-800 truncate">{q.projectName}</span>
                      {q.mode === 'consultation' && q.visitType && (
                        <span className="text-zinc-500 ml-2">· {q.visitType}</span>
                      )}
                    </div>
                    <span className="text-zinc-500 shrink-0 tabular-nums">{q.submittedAt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <form id="quote-form" onSubmit={handleSubmit} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-start">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#0A0A0B]">
              Project or Studio Name
            </span>
            <input
              type="text"
              required
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g. Residence Lounge Sofa"
              className="w-full rounded-md bg-white border border-zinc-300 text-[#0A0A0B] placeholder:text-zinc-400 font-body text-body-md px-gutter-md py-gutter-sm focus:border-[#0A0A0B] focus:ring-2 focus:ring-[#0A0A0B]/15 focus:outline-none transition duration-150"
            />
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#0A0A0B]">
              Email Address
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-gutter-md text-zinc-500 text-[20px] pointer-events-none"
                aria-hidden="true"
              >
                mail
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="studio@example.com"
                inputMode="email"
                className="w-full rounded-md bg-white border border-zinc-300 text-[#0A0A0B] placeholder:text-zinc-400 font-body text-body-md pl-11 pr-gutter-md py-gutter-sm focus:border-[#0A0A0B] focus:ring-2 focus:ring-[#0A0A0B]/15 focus:outline-none transition duration-150"
              />
            </div>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#0A0A0B]">
              Client Profile
            </span>
            <select
              value={selectedClientRole}
              onChange={(e) => onClientRoleChange(e.target.value)}
              className="w-full rounded-md bg-white border border-zinc-300 text-[#0A0A0B] font-body text-body-md px-gutter-md py-gutter-sm focus:border-[#0A0A0B] focus:ring-2 focus:ring-[#0A0A0B]/15 focus:outline-none transition duration-150"
            >
              <option value="Homeowners">Homeowner</option>
              <option value="Interior Designers">Interior Designer</option>
              <option value="Architects">Architect</option>
              <option value="Furniture Manufacturers">Furniture Manufacturer</option>
              <option value="Decorators">Decorator</option>
              <option value="Commercial Establishments">Commercial Establishment</option>
            </select>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#0A0A0B]">
              Primary Requirement
            </span>
            <select
              value={inquiryFocus}
              onChange={(e) => onInquiryFocusChange(e.target.value)}
              className="w-full rounded-md bg-white border border-zinc-300 text-[#0A0A0B] font-body text-body-md px-gutter-md py-gutter-sm focus:border-[#0A0A0B] focus:ring-2 focus:ring-[#0A0A0B]/15 focus:outline-none transition duration-150"
            >
              {FOCUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          {deskMode === 'consultation' && (
            <>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-[#0A0A0B]">
                  Consultation Format
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {VISIT_OPTIONS.map((opt) => {
                    const active = visitType === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setVisitType(opt)}
                        className={`rounded-md border px-3 py-2 text-xs font-semibold transition cursor-pointer text-center ${
                          active
                            ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                            : 'bg-white text-[#0A0A0B] border-zinc-300 hover:border-[#0A0A0B]'
                        }`}
                      >
                        {opt === 'Showroom Visit' ? 'In-Showroom' : 'Online Video'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-[#0A0A0B]">
                  Preferred Date
                </span>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-md bg-white border border-zinc-300 text-[#0A0A0B] font-body text-body-md px-gutter-md py-gutter-sm focus:border-[#0A0A0B] focus:ring-2 focus:ring-[#0A0A0B]/15 focus:outline-none transition duration-150 tabular-nums"
                />
              </label>
            </>
          )}

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
            <span
              id="quote-status"
              className={`font-body text-body-sm ${
                justSubmittedId ? 'text-[#0A0A0B] font-semibold' : 'text-zinc-500'
              }`}
            >
              {justSubmittedId
                ? `Request ${justSubmittedId} logged — our showroom team will reply within 1 business day.`
                : deskMode === 'consultation'
                  ? 'Complimentary 45-minute material & sizing walkthrough with our showroom team.'
                  : 'Response within 1 business day for residential and commercial inquiries.'}
            </span>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-[#0A0A0B] text-white px-gutter-lg py-gutter-sm shadow-[0_8px_20px_-4px_rgba(10,10,11,0.35)] hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0B] active:scale-[0.98] transition duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="font-label text-label-lg">
                {deskMode === 'consultation' ? 'Confirm consultation' : 'Send quote request'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
