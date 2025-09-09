
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface UserRoleContextType {
  userRole: string | null;
  setUserRole: (role: string | null) => void;
  loading: boolean;
}

const UserRoleContext = createContext<UserRoleContextType | undefined>(undefined);

export const UserRoleProvider = ({ children }: { children: ReactNode }) => {
  const [userRole, setUserRoleState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const storedRole = localStorage.getItem('userRole');
      if (storedRole) {
        setUserRoleState(storedRole);
      } else if (!pathname.startsWith('/login') && !pathname.startsWith('/')) {
        // Redirect to login if no role and not on a public page
        // router.push('/login');
      }
    } catch (e) {
      console.error("Could not access localStorage.");
    } finally {
      setLoading(false);
    }
  }, [pathname, router]);

  const setUserRole = (role: string | null) => {
    if (role) {
      localStorage.setItem('userRole', role);
    } else {
      localStorage.removeItem('userRole');
    }
    setUserRoleState(role);
  };

  return (
    <UserRoleContext.Provider value={{ userRole, setUserRole, loading }}>
      {children}
    </UserRoleContext.Provider>
  );
};

export const useUserRole = () => {
  const context = useContext(UserRoleContext);
  if (context === undefined) {
    throw new Error('useUserRole must be used within a UserRoleProvider');
  }
  return context;
};
