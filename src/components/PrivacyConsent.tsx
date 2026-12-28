import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import {
  getConsent,
  logVisitWithConsent,
  saveConsent,
  type ConsentChoice,
} from '../lib/analytics';
import { CARBON_ENTRANCE } from './CarbonMotion';

interface PrivacyConsentProps {
  ready: boolean;
  onOpenPolicyPage: () => void;
}

export function PrivacyConsent({
  ready,
  onOpenPolicyPage,
}: PrivacyConsentProps) {
  const [choice, setChoice] = useState<ConsentChoice>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    if (existing) {
      setChoice(existing.choice);
      if (existing.choice === 'accepted') {
        void logVisitWithConsent(existing.timestamp);
      }
    }
    setInitialized(true);
  }, []);

  const handleAccept = () => {
    const record = saveConsent('accepted');
    setChoice('accepted');
    void logVisitWithConsent(record.timestamp);
  };

  const handleDecline = () => {
    saveConsent('declined');
    setChoice('declined');
  };

  const showBanner = ready && initialized && choice === null;

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.aside
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ duration: 0.36, ease: CARBON_ENTRANCE }}
          role="dialog"
          aria-label="Privacy Policy and Cookie Consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[#0f62fe] bg-[#161616] text-white"
        >
          <div className="site-container flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#78a9ff]" />
              <div>
                <p className="text-[14px] font-medium text-white">
                  Your privacy matters
                </p>
                <p className="mt-1 max-w-[68ch] text-[13px] leading-[1.55] text-[#c6c6c6]">
                  With your permission, we record basic anonymous visit details (referral
                  platform, device, browser, screen size, language, and timezone) to understand
                  how people find IBM User Group Amravati. Nothing is tracked unless you accept.{' '}
                  <button
                    type="button"
                    onClick={onOpenPolicyPage}
                    className="cursor-pointer font-medium text-[#78a9ff] underline underline-offset-4 hover:text-[#a6c8ff]"
                  >
                    Read Privacy Policy
                  </button>
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-nowrap">
              <button
                type="button"
                onClick={handleDecline}
                className="h-10 flex-1 cursor-pointer border border-[#525252] bg-transparent px-4 text-[13px] font-medium text-[#e0e0e0] transition-colors hover:bg-[#262626] hover:text-white sm:flex-none"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="h-10 flex-1 cursor-pointer bg-[#0f62fe] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#0353e9] sm:flex-none"
              >
                Accept &amp; Continue
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

