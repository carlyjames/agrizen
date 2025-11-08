'use client';
import { DashboardNav } from './dashboard-nav';
import { Sheet, SheetContent, SheetTrigger } from '../../components/ui/sheet';
import { MenuIcon } from 'lucide-react';
import { useState, useEffect, useContext } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/api/auth';

const getNavItemsByRole = (role) => {
  switch (role) {
    case 'admin':
      return [
        { title: 'Dashboard', href: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
        { title: 'Farmers', href: '/dashboard/farmers', icon: 'users', label: 'users' },
        { title: 'Loans', href: '/dashboard/all-loans', icon: 'zap', label: 'programs' },
      ];
    case 'farmer':
      return [
        { title: 'Dashboard', href: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
        { title: 'Apply For Loan', href: '/dashboard/apply', icon: 'dashboard', label: 'Dashboard' },
        { title: 'Profile', href: '/dashboard/profile', icon: 'dashboard', label: 'Dashboard' },

      ];
    default:
      return [
        { title: 'Dashboard', href: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
      ];
  }
};

export function MobileSidebar({ className }) {
  const { user } = useAuth(); 
  const [navItems, setNavItems] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (user && user.role) {
      const items = getNavItemsByRole(user.role);
      setNavItems(items);
    }
  }, [user]);


  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <MenuIcon />
        </SheetTrigger>
        <SheetContent side="left" className="!px-0">
          <div className="space-y-4 py-4">
            <div className="px-3 py-2">
              <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                Overview
              </h2>
              <div className="space-y-1">
                <DashboardNav
                  items={navItems}
                  isMobileNav={true}
                  setOpen={setOpen}
                />
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
