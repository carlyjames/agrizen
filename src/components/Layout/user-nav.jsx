'use client';
import { CircleUserRound } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useState, useEffect } from 'react';
import { ExternalLink } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger
} from '../../components/ui/dropdown-menu';
import Link from 'next/link';
import { Badge } from '../ui/badge';

export function UserNav() {
  const { user, logout } = useAuth();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // First try to get from useAuth hook
    if (user) {
      setUserData(user.data);
      console.log('User from hook:', user);
      return;
    }

  }, [user]);


  const getDisplayName = () => {
    if (!userData) return 'Guest User';
    
    if (userData.fullName) {
      return userData.fullName;
    }
    
    if (userData.name) {
      return userData.name;
    }
    
    if (userData.phone) {
      return userData.phone;
    }
    
    return 'Guest User';
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="relative flex items-center gap-2 rounded-full cursor-pointer">
          <CircleUserRound className="h-[30px] w-[30px]" />
          <div className='flex flex-col items-start'>
            <div className='w-full flex items-center gap-2'>
              <h1 className='font-semibold truncate'>{getDisplayName()}</h1>
              
            </div>
            <p className='text-xs text-gray-400'>
              {userData?.email || 'Guest'}
            </p>
          </div>
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">
              {getDisplayName()}
            </p>
            <p className="text-xs leading-none text-muted-foreground">
              {userData?.email || 'No email'}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/profile">
              Profile
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </Link>
          </DropdownMenuItem>
          {userData?.role === 'admin' && (
            <DropdownMenuItem asChild>
              <Link href="/dashboard/settings">
                Settings
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </Link>
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}