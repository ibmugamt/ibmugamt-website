import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';
import {
  getConsent,
  logVisitWithConsent,
  saveConsent,
  type ConsentChoice,
} from '../lib/analytics';
import { CARBON_ENTRANCE } from './CarbonMotion';

interface PrivacyConsentProps {
  ready: boolean;
  policyOpen: boolean;
  onOpenPolicy: () => void;
  onClosePolicy: () => void;
}

export function PrivacyConsent({
  ready,
  policyOpen,
  onOpenPolicy,
  onClosePolicy,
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

  useEffect(() => {
    if (!policyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClosePolicy();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [policyOpen, onClosePolicy]);

  const handleAccept = () => {
    const record = saveConsent('accepted');
    setChoice('accepted');
    onClosePolicy();
    void logVisitWithConsent(record.timestamp);
  };

  const handleDecline = () => {
    saveConsent('declined');
    setChoice('declined');
    onClosePolicy();
  };

  const showBanner = ready && initialized && choice === null && !policyOpen;

  return (
    <>
      {/* Bottom Carbon Privacy Consent Popup */}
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
                      onClick={onOpenPolicy}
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

      {/* Full Privacy Policy Modal */}
      <AnimatePresence>
        {policyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClosePolicy}
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-policy-title"
            className="fixed inset-0 z-[55] flex items-center justify-center bg-[#161616]/75 p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.24, ease: CARBON_ENTRANCE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-[620px] overflow-y-auto border border-[#393939] bg-white text-[#161616]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#e0e0e0] p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0f62fe]">
                    IBM User Group Amravati
                  </p>
                  <h3
                    id="privacy-policy-title"
                    className="mt-1 text-[22px] font-normal text-[#161616]"
                  >
                    Privacy Policy &amp; Data Preferences
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClosePolicy}
                  aria-label="Close privacy policy"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#e0e0e0] text-[#161616] hover:bg-[#f4f4f4]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-6 text-[14px] leading-[1.65] text-[#525252]">
                <div>
                  <h4 className="font-medium text-[#161616]">1. Visitor analytics (opt-in only)</h4>
                  <p className="mt-1">
                    Only if you click <strong>Accept &amp; Continue</strong>, we store a random
                    anonymous visitor ID in your browser and send a single session entry to our
                    organizers’ private Google Sheet with: referral platform (e.g. LinkedIn,
                    WhatsApp, Luma, Direct), UTM parameters, landing path, device type, operating
                    system, browser, screen resolution, language, and timezone. We do{' '}
                    <strong>not</strong> collect your IP address, cookies for advertising, or sell
                    any data.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-[#161616]">2. Community forms</h4>
                  <p className="mt-1">
                    When you submit the <strong>Speak at an event</strong>,{' '}
                    <strong>Support with a venue</strong>, or <strong>Volunteer / Sponsor</strong>{' '}
                    form, the details you type (name, email, phone, profile links, and message) are
                    saved solely in our organizers’ private Google Sheet so the team can contact
                    you about IBM UG Amravati events.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-[#161616]">3. Your control</h4>
                  <p className="mt-1">
                    You can decline tracking or withdraw consent at any time using the buttons
                    below. Declining immediately clears your anonymous visitor ID from your browser
                    and stops any further analytics requests.
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f6f6f]">
                    Current choice:{' '}
                    <span className="text-[#161616]">
                      {choice === 'accepted'
                        ? 'Accepted'
                        : choice === 'declined'
                          ? 'Declined'
                          : 'Not selected yet'}
                    </span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 border-t border-[#e0e0e0]">
                <button
                  type="button"
                  onClick={handleDecline}
                  className="h-12 cursor-pointer bg-[#f4f4f4] px-5 text-left text-[14px] font-medium text-[#161616] transition-colors hover:bg-[#e8e8e8]"
                >
                  Decline tracking
                </button>
                <button
                  type="button"
                  onClick={handleAccept}
                  className="h-12 cursor-pointer bg-[#0f62fe] px-5 text-left text-[14px] font-medium text-white transition-colors hover:bg-[#0353e9]"
                >
                  Accept &amp; Continue
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

