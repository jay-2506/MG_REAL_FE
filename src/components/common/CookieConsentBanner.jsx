import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';

const CONSENT_KEY = 'mg_realty_cookie_consent_v1';

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (level) => {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ level, decidedAt: new Date().toISOString() })
      );
    } catch {
      // ignore storage failure
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Notice"
      className="fixed bottom-20 left-3 right-3 z-40 mx-auto max-w-4xl rounded-sm border border-gold-400/40 bg-navy-900 p-4 text-ivory-50 shadow-elevated sm:bottom-4 sm:left-4 sm:right-4 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 text-xs leading-relaxed text-ivory-50/85">
          <p className="font-semibold uppercase tracking-[0.16em] text-gold-400">
            Privacy &amp; Cookie Preferences
          </p>
          <p>
            MG REALTY uses essential session cookies for security and saved preferences. We never
            sell personal data. Review our{' '}
            <Link to="/legal/cookie-policy" className="underline hover:text-gold-400">
              Cookie Policy
            </Link>{' '}
            and{' '}
            <Link to="/legal/privacy-policy" className="underline hover:text-gold-400">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <Button variant="outline-light" size="sm" onClick={() => handleChoice('essential')}>
            Essential Only
          </Button>
          <Button variant="gold-solid" size="sm" onClick={() => handleChoice('all')}>
            Accept All
          </Button>
        </div>
      </div>
    </aside>
  );
}
