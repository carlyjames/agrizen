'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Loader from '../Loader';

export default function ClientLogic() {
  const [isPageLoading, setIsPageLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let timer;
    const handleStart = () => setIsPageLoading(true);
    const handleComplete = () => {
      timer = setTimeout(() => setIsPageLoading(false), 3000);
    };

    handleStart();

    handleComplete();

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  // return isPageLoading ? <Loader /> : null;
}
