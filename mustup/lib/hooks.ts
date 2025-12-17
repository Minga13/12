import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const REF_STORAGE_KEY = 'nexus_ref_code';
const REF_EXPIRY_DAYS = 30;

export function useReferral() {
  const [refCode, setRefCode] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // 1. Check URL for ?ref=CODE
    const urlRef = searchParams.get('ref');

    if (urlRef) {
      const data = {
        code: urlRef,
        timestamp: Date.now(),
      };
      localStorage.setItem(REF_STORAGE_KEY, JSON.stringify(data));
      setRefCode(urlRef);
    } else {
      // 2. Check LocalStorage if not in URL
      const stored = localStorage.getItem(REF_STORAGE_KEY);
      if (stored) {
        try {
          const { code, timestamp } = JSON.parse(stored);
          const ageDays = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
          
          if (ageDays <= REF_EXPIRY_DAYS) {
            setRefCode(code);
          } else {
            localStorage.removeItem(REF_STORAGE_KEY);
          }
        } catch (e) {
            console.error("Error parsing ref code", e);
        }
      }
    }
  }, [searchParams]);

  return refCode;
}
