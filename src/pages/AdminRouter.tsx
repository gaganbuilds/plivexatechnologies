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
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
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
        if (normalizedPath === '/admin') {
          navigateTo('/admin/dashboard');
        }
      })
      .catch(() => {
        setUser(null);
        if (normalizedPath !== '/admin/login') {
          navigateTo('/admin/login');
        }
      })
      .finally(() => setChecked(true));
  }, [normalizedPath]);

  if (!checked) {
    return (
      <div className="min-h-screen bg-[#F7F7F8] flex items-center justify-center text-[14px] text-[#666666]">
        Verifying session...
      </div>
    );
  }

  if (!user || normalizedPath === '/admin/login') {
    return <AdminLoginPage onSuccess={(u) => setUser(u)} />;
  }

  const handleLogout = async () => {
    await adminFetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
    setCsrfToken('');
    navigateTo('/admin/login');
  };

  let view = <AdminDashboardView />;

  if (normalizedPath === '/admin/enquiries') {
    view = <AdminEnquiriesView defaultType="all" />;
  } else if (normalizedPath === '/admin/enquiries/contact') {
    view = <AdminEnquiriesView defaultType="contact" />;
  } else if (normalizedPath === '/admin/enquiries/project') {
    view = <AdminEnquiriesView defaultType="project" />;
  } else if (normalizedPath.startsWith('/admin/enquiries/')) {
    const id = normalizedPath.slice('/admin/enquiries/'.length).replace(/\/+$/, '');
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
  } else if (normalizedPath === '/admin/follow-ups') {
    view = <AdminFollowUpsView />;
  } else if (normalizedPath === '/admin/clients') {
    view = <AdminClientsView />;
  } else if (normalizedPath === '/admin/content') {
    view = <AdminContentView />;
  } else if (normalizedPath === '/admin/activity-logs') {
    view = <AdminActivityLogsView />;
  } else if (normalizedPath === '/admin/settings') {
    view = <AdminSettingsView currentUser={user} />;
  }

  return (
    <AdminLayout user={user} pathname={normalizedPath} onLogout={handleLogout}>
      {view}
    </AdminLayout>
  );
}
