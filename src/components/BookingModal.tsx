import {useEffect, useState, FormEvent} from 'react';
import {X, CheckCircle2, Phone, Mail, Calendar, Users} from 'lucide-react';
import {BUSINESS_INFO} from '../data/happyfieldData';

interface BookingModalProps {
  isOpen: boolean;
  initialTab: 'booking' | 'contact';
  initialTopic?: string;
  onClose: () => void;
}

const TIME_SLOTS = [
  '8:00 am',
  '9:00 am',
  '10:00 am',
  '11:00 am',
  '12:00 pm',
  '1:00 pm',
  '2:00 pm',
];

function getDateBounds() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const max = new Date();
  max.setDate(max.getDate() + 42);
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return {min: fmt(tomorrow), max: fmt(max)};
}

export function BookingModal({
  isOpen,
  initialTab,
  initialTopic = 'General Enquiry',
  onClose,
}: BookingModalProps) {
  const [activeTab, setActiveTab] = useState<'booking' | 'contact'>(initialTab);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string>('');
  const {min: minDate, max: maxDate} = getDateBounds();

  // Booking fields
  const [date, setDate] = useState(minDate);
  const [guests, setGuests] = useState('4');
  const [timeSlot, setTimeSlot] = useState('10:00 am');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Contact fields
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setTopic(initialTopic);
      setSubmittedRef(null);
      setError('');
    }
  }, [isOpen, initialTab, initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (activeTab === 'booking') {
      if (!date || date < minDate || date > maxDate) {
        setError('Happy Room bookings are open from tomorrow up to 6 weeks ahead.');
        return;
      }
      const refNum = `HF-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(refNum);
    } else {
      if (!message.trim() || message.trim().length < 10) {
        setError('Please include a brief message so our team can help.');
        return;
      }
      const refNum = `ENQ-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(refNum);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-[#171614]/50 backdrop-blur-[6px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FAF8F3] rounded-2xl shadow-2xl p-6 sm:p-8 border border-[#E2DACB]">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2DACB]">
          <div>
            <h2
              id="modal-title"
              className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#171614]"
            >
              {activeTab === 'booking' ? 'Book Happy Room' : 'Contact Happyfield'}
            </h2>
            <p className="mt-1 text-sm text-[#5D574F]">
              {activeTab === 'booking'
                ? 'Limited reservations for 1–12 guests, up to 6 weeks ahead.'
                : 'Catering, private events, Happy Shop merch, or diner questions.'}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-[#F2EDE2] text-[#171614] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive segmented tab switch */}
        <div className="mt-5 grid grid-cols-2 gap-1 p-1 bg-[#F2EDE2] rounded-xl">
          <button
            type="button"
            onClick={() => {
              setActiveTab('booking');
              setSubmittedRef(null);
              setError('');
            }}
            className={`py-2 px-3 text-sm font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'booking'
                ? 'bg-[#FAF8F3] text-[#171614] shadow-sm'
                : 'text-[#5D574F] hover:text-[#171614]'
            }`}
          >
            Happy Room
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('contact');
              setSubmittedRef(null);
              setError('');
            }}
            className={`py-2 px-3 text-sm font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'contact'
                ? 'bg-[#FAF8F3] text-[#171614] shadow-sm'
                : 'text-[#5D574F] hover:text-[#171614]'
            }`}
          >
            Contact & Catering
          </button>
        </div>

        {submittedRef ? (
          <div className="py-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#F4C430]/35 flex items-center justify-center text-[#171614]">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold text-[#171614]">
              {activeTab === 'booking' ? 'Request received' : 'Message sent'}
            </h3>
            <p className="mt-2 text-sm text-[#5D574F] max-w-sm mx-auto leading-relaxed">
              {activeTab === 'booking' ? (
                <>
                  Thanks, {name}. Your request for{' '}
                  <span className="font-medium text-[#171614] tabular-nums">
                    {guests} {Number(guests) === 1 ? 'guest' : 'guests'} on {date} at {timeSlot}
                  </span>{' '}
                  has been recorded (Ref{' '}
                  <span className="font-medium text-[#171614] tabular-nums">
                    {submittedRef}
                  </span>
                  ). We’ll confirm shortly at {email}.
                </>
              ) : (
                <>
                  Thanks, {name}. Our team has received your {topic.toLowerCase()} note (Ref{' '}
                  <span className="font-medium text-[#171614] tabular-nums">
                    {submittedRef}
                  </span>
                  ) and will reply to {email}.
                </>
              )}
            </p>
            <p className="mt-4 text-xs text-[#5D574F]">
              Demo preview: no live booking is transmitted from this screen. For real reservations call{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="underline text-[#171614] tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#171614] text-[#FAF8F3] text-sm font-medium hover:bg-[#171614]/88 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            {activeTab === 'booking' ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[#5D574F] mb-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Date
                    </span>
                    <input
                      type="date"
                      value={date}
                      min={minDate}
                      max={maxDate}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
                    />
                  </label>
                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-[#5D574F] mb-1.5">
                      <Users className="w-3.5 h-3.5" />
                      Party Size
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
                    >
                      {Array.from({length: 12}, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#5D574F] mb-1.5">
                    Preferred Seating
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`py-2 px-1 rounded-lg text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                          timeSlot === slot
                            ? 'bg-[#F4C430] border-[#DFA914] text-[#171614]'
                            : 'bg-white border-[#E2DACB] text-[#5D574F] hover:text-[#171614] hover:border-[#171614]/30'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <label className="block">
                <span className="block text-xs font-medium text-[#5D574F] mb-1.5">
                  Enquiry Topic
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
                >
                  <option>General Enquiry</option>
                  <option>Catering & Events</option>
                  <option>Happy Shop Merch & Vouchers</option>
                  <option>Large Group Enquiry (12+)</option>
                </select>
              </label>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-medium text-[#5D574F] mb-1.5">
                  Full Name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] placeholder:text-[#5D574F]/50 focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
                />
              </label>
              <label className="block">
                <span className="block text-xs font-medium text-[#5D574F] mb-1.5">
                  Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] placeholder:text-[#5D574F]/50 focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
                />
              </label>
            </div>

            {activeTab === 'booking' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-medium text-[#5D574F] mb-1.5">
                    Phone (Optional)
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="04XX XXX XXX"
                    className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] tabular-nums placeholder:text-[#5D574F]/50 focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-medium text-[#5D574F] mb-1.5">
                    Notes (Optional)
                  </span>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="High chair, dietary note..."
                    className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] placeholder:text-[#5D574F]/50 focus:outline-none focus:ring-2 focus:ring-[#F4C430]"
                  />
                </label>
              </div>
            ) : (
              <label className="block">
                <span className="block text-xs font-medium text-[#5D574F] mb-1.5">
                  Message
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your event, date, or question..."
                  className="w-full rounded-xl border border-[#E2DACB] bg-white px-3.5 py-2.5 text-sm text-[#171614] placeholder:text-[#5D574F]/50 focus:outline-none focus:ring-2 focus:ring-[#F4C430] resize-none"
                />
              </label>
            )}

            {error && (
              <p className="text-xs font-medium text-[#9B2C2C] bg-[#FEEBC8]/60 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-full bg-[#F4C430] text-[#171614] text-sm font-semibold hover:bg-[#DFA914] active:scale-[0.99] transition-all cursor-pointer shadow-[0_4px_14px_rgba(244,196,48,0.28)]"
            >
              {activeTab === 'booking'
                ? 'Request Happy Room Table'
                : 'Send Enquiry'}
            </button>

            <div className="pt-3 border-t border-[#E2DACB]/80 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5D574F]">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#171614] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#171614] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                {BUSINESS_INFO.email}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
