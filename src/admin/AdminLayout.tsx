import type { ReactNode } from 'react';
import {
  Activity,
  Briefcase,
  CalendarClock,
  FileEdit,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  Users,
} from 'lucide-react';
import type { AdminUser } from './adminApi';
import { navigateTo } from '../utils/navigation';

interface AdminLayoutProps {
  user: AdminUser;
  pathname: string;
  onLogout: () => void;
  children: ReactNode;
}

export function AdminLayout({
  user,
  pathname,
  onLogout,
  children,
}: AdminLayoutProps) {
  const navItems = [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'All Enquiries', href: '/admin/enquiries', icon: Inbox },
    { label: 'Contact Enquiries', href: '/admin/enquiries/contact', icon: Mail },
    { label: 'Project Enquiries', href: '/admin/enquiries/project', icon: Briefcase },
    { label: 'Follow-ups', href: '/admin/follow-ups', icon: CalendarClock },
    { label: 'Clients', href: '/admin/clients', icon: Users },
    ...(user.role !== 'sales_manager'
      ? [
          { label: 'Content Manager', href: '/admin/content', icon: FileEdit },
          { label: 'Activity Logs', href: '/admin/activity-logs', icon: Activity },
        ]
      : []),
    ...(user.role === 'super_admin'
      ? [{ label: 'Settings & Users', href: '/admin/settings', icon: Settings }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#F7F7F8] text-[#171717] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-[250px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-[#E5E5E5] flex flex-col justify-between">
        <div>
          <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
            <a
              href="/admin/dashboard"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/admin/dashboard');
              }}
              className="flex items-center gap-2"
            >
              <img
                src="/assets/plivexa-logo.png"
                alt="Plivexa"
                className="h-[28px] w-auto object-contain"
              />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#E32636]">
                CRM
              </span>
            </a>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                  }}
                  className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2.5 rounded-[8px] text-[13.5px] font-medium transition-colors ${
                    active
                      ? 'bg-[#E32636] text-white'
                      : 'text-[#444444] hover:bg-[#F4F4F5] hover:text-[#171717]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#E5E5E5] hidden lg:block">
          <div className="mb-3">
            <p className="text-[13.5px] font-semibold text-[#171717] truncate">
              {user.name}
            </p>
            <p className="text-[11.5px] text-[#666666] uppercase tracking-wider">
              {user.role.replace('_', ' ')}
            </p>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 h-[38px] rounded-[8px] border border-[#E5E5E5] hover:border-[#E32636] text-[13px] font-semibold text-[#171717] hover:text-[#E32636] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white border-b border-[#E5E5E5] px-5 sm:px-8 py-3.5 flex items-center justify-between">
          <p className="text-[13px] text-[#666666]">
            Plivexa Technologies — Private Administrative CRM
          </p>
          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#666666] hover:text-[#E32636]"
            >
              View Website ↗
            </a>
            <button
              type="button"
              onClick={onLogout}
              className="lg:hidden inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#E32636]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
