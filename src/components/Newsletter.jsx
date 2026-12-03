import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!agreed) {
      setError('Please confirm the checkbox to submit.');
      return;
    }

    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      <h3 className="text-[13.5px] font-medium text-[#F6F5F0] pb-3.5 mb-5 border-b border-white/20">
        Stay Connected
      </h3>

      {subscribed ? (
        <div className="p-4 border border-white/20 bg-white/5 text-[13px] text-[#EFEEE8] flex items-start gap-2.5 leading-relaxed">
          <Check className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
          <span>
            Thank you. For service inquiries, please call 603-428-6060 or email
            info@forwater.com.
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="Email address"
              aria-label="Email address"
              className="w-full bg-transparent border border-white/35 px-3.5 py-2.5 pr-11 text-[13.5px] text-[#F6F5F0] placeholder-[#EFEEE8]/60 focus:outline-none focus:border-[#F6F5F0] transition-colors"
            />
            <button
              type="submit"
              aria-label="Submit email"
              className="absolute right-0 top-0 bottom-0 px-3 text-[#F6F5F0] hover:opacity-75 transition-opacity flex items-center justify-center cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
            </button>
          </div>

          <label className="flex items-start gap-2.5 text-[12px] leading-[1.55] text-[#EFEEE8]/80 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (error) setError('');
              }}
              className="mt-1 accent-[#F6F5F0] cursor-pointer"
            />
            <span>
              Receive seasonal well maintenance notes from Contoocook Artesian
              Well Company.
            </span>
          </label>

          {error && (
            <p role="alert" className="text-[12px] text-[#E5C3B8]">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
