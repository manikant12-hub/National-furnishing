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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<{ projectName?: string; email?: string }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = projectName.trim();
    const trimmedEmail = email.trim();
    const nextErrors: { projectName?: string; email?: string } = {};

    if (trimmedName.length < 2) {
      nextErrors.projectName = 'Please enter a project or studio name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address so our showroom desk can reply.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      setJustSubmittedId(null);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      const refId = `${deskMode === 'consultation' ? 'NFV' : 'NF'}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newQuote: SubmittedQuote = {
        id: refId,
        projectName: trimmedName,
        email: trimmedEmail,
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
      setIsSubmitting(false);
    }, 320);
  };

  return (
    <section
      id="quote"
      className="rounded-[10px] bg-[#F9FAFC] border border-[#B3B4BD] p-5 sm:p-gutter-xl shadow-[0_20px_44px_-14px_rgba(20,22,25,0.1)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-sm uppercase text-[#0A21C0]">
              Showroom &amp; Trade Desk
            </span>
            <div
              role="tablist"
              aria-label="Desk mode"
              className="inline-flex rounded-full bg-[#EFF1F6] p-1 border border-[#B3B4BD]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={deskMode === 'quote'}
                onClick={() => setDeskMode('quote')}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-full font-label text-[11px] uppercase transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  deskMode === 'quote'
                    ? 'bg-[#141619] text-[#FFFFFF]'
                    : 'text-[#141619] hover:bg-[#F9FAFC]'
                }`}
              >
                Material Quote
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={deskMode === 'consultation'}
                onClick={() => setDeskMode('consultation')}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-full font-label text-[11px] uppercase transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  deskMode === 'consultation'
                    ? 'bg-[#141619] text-[#FFFFFF]'
                    : 'text-[#141619] hover:bg-[#F9FAFC]'
                }`}
              >
                Book Consultation
              </button>
            </div>
          </div>

          <h2 className="font-headline text-headline-lg text-[#141619] text-balance">
            {deskMode === 'consultation'
              ? 'Schedule a showroom visit or design consultation'
              : 'Start a custom sofa or material quote'}
          </h2>
          <p className="font-body text-body-md text-[#4C4F5E] text-pretty">
            {deskMode === 'consultation'
              ? 'Meet our material specialists in our Hubli showroom or online to review fabric drape, custom sofa sizing, mattress comfort profiles, and vinyl flooring boards.'
              : 'Share your project name and email to receive tailored pricing, custom dimensions, or physical upholstery and vinyl flooring swatches from our Hubli showroom.'}
          </p>

          <address className="not-italic mt-1 rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] px-3.5 py-3 flex items-start gap-2.5 text-xs text-[#141619]">
            <span className="material-symbols-outlined text-[18px] text-[#127749] shrink-0 mt-0.5" aria-hidden="true">
              location_on
            </span>
            <div className="min-w-0">
              <span className="font-label text-[11px] uppercase tracking-wider text-[#0A21C0] block">
                Showroom Address · Hubli
              </span>
              <span className="font-title font-semibold text-[#141619] block">
                Anchatgeri Oni, Near Moorusavir Math Rd, Hubli, Karnataka
              </span>
            </div>
          </address>

          {selectedSwatches.length > 0 && (
            <div className="mt-2 pt-3 border-t border-[#B3B4BD] flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-[#141619]">
                Attached Swatches ({selectedSwatches.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedSwatches.map((sw) => (
                  <span
                    key={sw.id}
                    className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] px-2.5 py-1 text-xs text-[#141619]"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-[#141619]/25 shrink-0"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <span className="font-medium">{sw.name}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveSwatch(sw.id)}
                      aria-label={`Remove ${sw.name}`}
                      className="text-[#4C4F5E] hover:text-[#141619] ml-0.5 cursor-pointer"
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
            <div className="mt-2 pt-3 border-t border-[#B3B4BD] flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase text-[#0A21C0]">
                Recent Desk Inquiries
              </span>
              <ul className="flex flex-col gap-1.5">
                {submittedQuotes.slice(0, 2).map((q) => (
                  <li
                    key={q.id}
                    className="rounded-[10px] bg-[#EFF1F6] border border-[#B3B4BD] px-3 py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-mono font-medium text-[#127749] mr-2 tabular-nums">{q.id}</span>
                      <span className="font-semibold text-[#141619] truncate">{q.projectName}</span>
                      {q.mode === 'consultation' && q.visitType && (
                        <span className="text-[#4C4F5E] ml-2">· {q.visitType}</span>
                      )}
                    </div>
                    <span className="text-[#4C4F5E] shrink-0 tabular-nums">{q.submittedAt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <form
          id="quote-form"
          noValidate
          onSubmit={handleSubmit}
          aria-busy={isSubmitting}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-start"
        >
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#141619]">
              Project or Studio Name
            </span>
            <input
              type="text"
              required
              disabled={isSubmitting}
              aria-invalid={Boolean(formErrors.projectName)}
              aria-describedby={formErrors.projectName ? 'err-project-name' : undefined}
              value={projectName}
              onChange={(e) => {
                setProjectName(e.target.value);
                if (formErrors.projectName) {
                  setFormErrors((prev) => ({ ...prev, projectName: undefined }));
                }
              }}
              placeholder="e.g. Residence Lounge Sofa"
              className={`min-h-[44px] w-full rounded-[10px] bg-[#F9FAFC] border font-body text-body-md px-gutter-md py-gutter-sm text-[#141619] placeholder:text-[#4C4F5E] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                formErrors.projectName
                  ? 'border-[#BA1A1A] ring-2 ring-[#BA1A1A]/15'
                  : 'border-[#B3B4BD] hover:border-[#0A21C0]'
              }`}
            />
            {formErrors.projectName && (
              <span id="err-project-name" role="alert" className="text-xs font-medium text-[#BA1A1A]">
                {formErrors.projectName}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#141619]">
              Email Address
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined absolute left-gutter-md text-[#0A21C0] text-[20px] pointer-events-none"
                aria-hidden="true"
              >
                mail
              </span>
              <input
                type="email"
                required
                disabled={isSubmitting}
                aria-invalid={Boolean(formErrors.email)}
                aria-describedby={formErrors.email ? 'err-email' : undefined}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (formErrors.email) {
                    setFormErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="studio@example.com"
                inputMode="email"
                className={`min-h-[44px] w-full rounded-[10px] bg-[#F9FAFC] border font-body text-body-md pl-11 pr-gutter-md py-gutter-sm text-[#141619] placeholder:text-[#4C4F5E] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                  formErrors.email
                    ? 'border-[#BA1A1A] ring-2 ring-[#BA1A1A]/15'
                    : 'border-[#B3B4BD] hover:border-[#0A21C0]'
                }`}
              />
            </div>
            {formErrors.email && (
              <span id="err-email" role="alert" className="text-xs font-medium text-[#BA1A1A]">
                {formErrors.email}
              </span>
            )}
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-[#141619]">
              Client Profile
            </span>
            <select
              disabled={isSubmitting}
              value={selectedClientRole}
              onChange={(e) => onClientRoleChange(e.target.value)}
              className="min-h-[44px] w-full rounded-[10px] bg-[#F9FAFC] border border-[#B3B4BD] hover:border-[#0A21C0] text-[#141619] font-body text-body-md px-gutter-md py-gutter-sm transition duration-300 disabled:opacity-50"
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
            <span className="font-label text-label-md text-[#141619]">
              Primary Requirement
            </span>
            <select
              disabled={isSubmitting}
              value={inquiryFocus}
              onChange={(e) => onInquiryFocusChange(e.target.value)}
              className="min-h-[44px] w-full rounded-[10px] bg-[#F9FAFC] border border-[#B3B4BD] hover:border-[#0A21C0] text-[#141619] font-body text-body-md px-gutter-md py-gutter-sm transition duration-300 disabled:opacity-50"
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
                <span className="font-label text-label-md text-[#141619]">
                  Consultation Format
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {VISIT_OPTIONS.map((opt) => {
                    const active = visitType === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => setVisitType(opt)}
                        className={`min-h-[44px] rounded-[10px] border px-3 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer text-center disabled:opacity-50 ${
                          active
                            ? 'bg-[#141619] text-[#FFFFFF] border-[#141619]'
                            : 'bg-[#F9FAFC] text-[#141619] border-[#B3B4BD] hover:border-[#0A21C0]'
                        }`}
                      >
                        {opt === 'Showroom Visit' ? 'In-Showroom' : 'Online Video'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-[#141619]">
                  Preferred Date
                </span>
                <input
                  type="date"
                  disabled={isSubmitting}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="min-h-[44px] w-full rounded-[10px] bg-[#F9FAFC] border border-[#B3B4BD] hover:border-[#0A21C0] text-[#141619] font-body text-body-md px-gutter-md py-gutter-sm transition duration-300 tabular-nums disabled:opacity-50"
                />
              </label>
            </>
          )}

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
            <div id="quote-status" role="status" aria-live="polite" className="min-w-0 flex-1">
              {justSubmittedId ? (
                <span className="inline-flex items-center gap-2 font-body text-body-sm font-semibold text-[#127749]">
                  <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                    verified
                  </span>
                  <span>
                    {`Reference ${justSubmittedId} logged — our Hubli showroom team will reply within 1 business day.`}
                  </span>
                </span>
              ) : (
                <span className="font-body text-body-sm text-[#4C4F5E]">
                  {deskMode === 'consultation'
                    ? 'Complimentary 45-minute material & sizing walkthrough with our Hubli showroom team.'
                    : 'Response within 1 business day for residential and commercial inquiries.'}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#141619] text-[#FFFFFF] px-gutter-lg py-gutter-sm shadow-[0_8px_20px_-4px_rgba(20,22,25,0.35)] hover:bg-[#0A21C0] active:scale-[0.98] disabled:bg-[#B3B4BD] disabled:cursor-not-allowed transition-all duration-300 cursor-pointer whitespace-nowrap shrink-0"
            >
              {isSubmitting && (
                <span
                  className="w-4 h-4 rounded-full border-2 border-[#FFFFFF]/30 border-t-[#FFFFFF] animate-spin"
                  aria-hidden="true"
                />
              )}
              <span className="font-label text-label-lg">
                {isSubmitting
                  ? 'Sending inquiry…'
                  : deskMode === 'consultation'
                    ? 'Confirm consultation'
                    : 'Send quote request'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
