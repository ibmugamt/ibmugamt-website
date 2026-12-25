import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { CARBON_PRODUCTIVE } from './CarbonMotion';

interface CustomSelectProps {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  required?: boolean;
}

export function CustomSelect({
  id,
  label,
  value,
  options,
  onChange,
  required = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(() =>
    Math.max(0, options.indexOf(value))
  );
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const idx = options.indexOf(value);
    if (idx >= 0) setHighlighted(idx);
  }, [value, options]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlighted((prev) => (prev + 1) % options.length);
      }
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        setHighlighted((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open) {
        onChange(options[highlighted]);
        setOpen(false);
      } else {
        setOpen(true);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <label
        htmlFor={id}
        className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#525252]"
      >
        {label}
        {required ? ' *' : ''}
      </label>

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`mt-1.5 flex h-11 w-full cursor-pointer items-center justify-between border-b-2 px-3.5 text-left text-[14px] transition-colors focus:outline-none ${
          open
            ? 'border-[#0f62fe] bg-[#edf5ff]/55 text-[#161616]'
            : 'border-[#8d8d8d] bg-[#f4f4f4] text-[#161616] hover:border-[#161616] hover:bg-[#ebebeb]'
        }`}
      >
        <span className="truncate pr-2 font-normal">{value}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#0f62fe]' : 'text-[#525252]'
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: CARBON_PRODUCTIVE }}
            className="absolute left-0 right-0 top-full z-40 mt-1 max-h-[220px] overflow-y-auto border border-[#e0e0e0] bg-white py-1 shadow-[0_12px_32px_rgba(22,22,22,0.14)]"
          >
            {options.map((option, idx) => {
              const isSelected = option === value;
              const isHighlighted = idx === highlighted;
              return (
                <li
                  key={option}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlighted(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`flex cursor-pointer items-center justify-between border-l-2 px-3.5 py-2.5 text-[14px] transition-colors ${
                    isSelected
                      ? 'border-[#0f62fe] bg-[#edf5ff] font-medium text-[#0043ce]'
                      : isHighlighted
                        ? 'border-transparent bg-[#f4f4f4] text-[#161616]'
                        : 'border-transparent bg-white text-[#161616]'
                  }`}
                >
                  <span className="truncate pr-2">{option}</span>
                  {isSelected && <Check className="h-4 w-4 shrink-0 text-[#0f62fe]" />}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

