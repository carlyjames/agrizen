// src/app/dashboard/layout.jsx
import DashboardClientLayout from './client-layout';

export const metadata = {
  title: 'Kayi Mall Admin',
  description: 'Kayi Mall admin dashboard',
};

export default function DashboardLayout({ children }) {
  return <DashboardClientLayout>{children}</DashboardClientLayout>;
}
