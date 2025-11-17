'use client';
import React, { useState, useEffect } from 'react';
import { DashboardNav } from './dashboard-nav';
import { cn } from '../../lib/utils';
import { ChevronLeft } from 'lucide-react';
import { useSidebar } from '../../hooks/useSidebar';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

// Define navigation items based on roles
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
        { title: 'Loans', href: '/dashboard/my-loans', icon: 'dashboard', label: 'Dashboard' },
        { title: 'Fertilizer and Tools', href: '/dashboard/fertilizers-and-tools', icon: 'dashboard', label: 'Dashboard' },
        { title: 'Profile', href: '/dashboard/profile', icon: 'dashboard', label: 'Dashboard' },

      ];
    default:
      return [
        { title: 'Dashboard', href: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
      ];
  }
};

const Sidebar = ({ className }) => {
  // const { user } = useAuth();
  const [navItems, setNavItems] = useState([]);
  const { isMinimized, toggle } = useSidebar();
  const [user, setUser] = useState(null);
  const [metrics, setMetrics] = useState([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const userDetails = localStorage.getItem('user');
      if (userDetails) {
        const parsedData = JSON.parse(userDetails);
        setUser(parsedData);
      }
    } catch (error) {
      console.error('Error parsing user details:', error);
    }
  }, []);

  useEffect(() => {
    if (user?.role) {
      const items = getNavItemsByRole(user.role);
      setNavItems(items);
    }
  }, [user]);

  const handleToggle = () => {
    toggle();
  };

  return (
    <aside
      className={cn(
        `relative hidden h-screen flex-none border-r bg-card transition-[width] duration-500 md:block`,
        !isMinimized ? 'w-72' : 'w-[72px]',
        className
      )}
    >
      {/* Logo section */}
      <div className="hidden p-5 pt-10 lg:block">
        <Link href={'/'}>
          <p className="text-2xl font-bold text-green-700">Agrizen</p>
        </Link>
      </div>

      {/* Toggle button */}
      <ChevronLeft
        className={cn(
          'absolute -right-3 top-10 z-50 cursor-pointer rounded-full border bg-background text-3xl text-foreground',
          isMinimized && 'rotate-180'
        )}
        onClick={handleToggle}
      />

      {/* Navigation items */}
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          {user && (
            <div className="mb-4 px-4">
              <p className="text-sm font-medium">
                {user.fullName || user.name}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {user.role}
              </p>
            </div>
          )}
          <div className="mt-3 space-y-1">
            <DashboardNav items={navItems} />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;