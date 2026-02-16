import { useState } from 'react';
import { Mail } from 'lucide-react';
import Button from './Button';

export default function NewsletterSignup({ dark = false }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  if (submitted) {
    return (
      <div className={`text-center py-4 ${dark ? 'text-cream' : 'text-sage'}`}>
        <p className="font-body font-semibold">Welcome aboard!</p>
        <p className="text-sm mt-1 opacity-80">Check your inbox for a warm welcome.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Mail
          size={18}
          className={`absolute left-3 top-1/2 -translate-y-1/2 ${dark ? 'text-cream/50' : 'text-warmgray'}`}
          aria-hidden="true"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          aria-label="Email address"
          className={`w-full pl-10 pr-4 py-3 rounded-lg font-body text-sm focus:outline-none focus:ring-2 focus:ring-sage/50 ${
            dark
              ? 'bg-white/10 text-cream placeholder-cream/50 border border-white/20'
              : 'bg-white text-charcoal placeholder-warmgray border border-sand'
          }`}
        />
      </div>
      <Button type="submit" variant={dark ? 'secondary' : 'primary'} size="md">
        Subscribe
      </Button>
    </form>
  );
}
