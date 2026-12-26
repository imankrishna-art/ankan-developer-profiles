import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';

interface ToastContextValue {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((text: string) => {
    setMessage(text);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setMessage(null);
      timerRef.current = null;
    }, 2600);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 animate-toast-in items-center gap-2 rounded-full border border-[#FFD700]/45 bg-[#121212]/95 px-4 py-2.5 text-sm font-medium text-white shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_20px_rgba(255,215,0,0.2)] backdrop-blur-xl"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FFD700] text-[#0A0A0A]">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          <span>{message}</span>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
