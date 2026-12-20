import { useEffect, useState } from 'react';
import { adminFetch, setCsrfToken, type AdminUser } from '../admin/adminApi';
import { AdminDashboardView } from '../admin/AdminDashboardView';
import { AdminEnquiriesView } from '../admin/AdminEnquiriesView';
import { AdminEnquiryDetailView } from '../admin/AdminEnquiryDetailView';
import { AdminLayout } from '../admin/AdminLayout';
import { AdminLoginPage } from '../admin/AdminLoginPage';
import {
  AdminActivityLogsView,
  AdminClientsView,
  AdminContentView,
  AdminFollowUpsView,
  AdminSettingsView,
} from '../admin/AdminModulesView';
import { navigateTo } from '../utils/navigation';

interface AdminRouterProps {
  pathname: string;
}

export function AdminRouter({ pathname }: AdminRouterProps) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    document.title = 'Admin CRM | Plivexa Technologies';
    fetch('/api/admin/me', { credentials: 'include' })
      .then(async (res) => {
        if (!res.ok) throw new Error('unauth');
        const data = await res.json();
        setCsrfToken(data.csrfToken || '');
        setUser(data.user);
      })
      .catch(() => {
        setUser(null);
        if (pathname !== '/admin/login') {
          navigateTo('/admin/login');
        }
      })
      .finally(() => setChecked(true));
  }, [pathname]);

  if (!checked) {
    return (
      <div className="min-h-screen bg-[#F7F7F8] flex items-center justify-center text-[14px] text-[#666666]">
        Verifying session...
      </div>
    );
  }

  if (!user || pathname === '/admin/login') {
    return <AdminLoginPage onSuccess={(u) => setUser(u)} />;
  }

  const handleLogout = async () => {
    await adminFetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
    setCsrfToken('');
    navigateTo('/admin/login');
  };

  let view = <AdminDashboardView />;

  if (pathname === '/admin/enquiries') {
    view = <AdminEnquiriesView defaultType="all" />;
  } else if (pathname === '/admin/enquiries/contact') {
    view = <AdminEnquiriesView defaultType="contact" />;
  } else if (pathname === '/admin/enquiries/project') {
    view = <AdminEnquiriesView defaultType="project" />;
  } else if (pathname.startsWith('/admin/enquiries/')) {
    const id = pathname.slice('/admin/enquiries/'.length).replace(/\/+$/, '');
    const params = new URLSearchParams(
      typeof window !== 'undefined' ? window.location.search : ''
    );
    const type = params.get('type') === 'contact' ? 'contact' : 'project';
    view = (
      <AdminEnquiryDetailView
        enquiryId={id}
        enquiryType={type}
        currentUser={user}
      />
    );
  } else if (pathname === '/admin/follow-ups') {
    view = <AdminFollowUpsView />;
  } else if (pathname === '/admin/clients') {
    view = <AdminClientsView />;
  } else if (pathname === '/admin/content') {
    view = <AdminContentView />;
  } else if (pathname === '/admin/activity-logs') {
    view = <AdminActivityLogsView />;
  } else if (pathname === '/admin/settings') {
    view = <AdminSettingsView currentUser={user} />;
  }

  return (
    <AdminLayout user={user} pathname={pathname} onLogout={handleLogout}>
      {view}
    </AdminLayout>
  );
}
