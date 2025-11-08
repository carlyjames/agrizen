// components/NavigationSpinner.tsx
'use client';

import { useEffect, useState, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const NavigationSpinnerContent = () => {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleStart = () => setLoading(true);
    const handleComplete = () => setLoading(false);

    // Listen to route changes
    handleComplete(); // Complete loading when route changes

    return () => {
      setLoading(false);
    };
  }, [pathname, searchParams]);

  // Show loading on initial page navigation
  useEffect(() => {
    const handleBeforeUnload = () => setLoading(true);
    
    // Handle browser navigation
    window.addEventListener('beforeunload', handleBeforeUnload);
    
    // Handle programmatic navigation
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;
    
    history.pushState = function(...args) {
      setLoading(true);
      return originalPushState.apply(history, args);
    };
    
    history.replaceState = function(...args) {
      setLoading(true);
      return originalReplaceState.apply(history, args);
    };
    
    const handlePopState = () => setLoading(true);
    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          {/* Spinner */}
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
        <p className="text-sm text-gray-600 font-medium">Loading...</p>
      </div>
    </div>
  );
};

const NavigationSpinner = () => {
  return (
    <Suspense fallback={null}>
      <NavigationSpinnerContent />
    </Suspense>
  );
};

export default NavigationSpinner;