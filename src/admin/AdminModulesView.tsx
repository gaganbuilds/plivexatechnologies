import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Database, Trash2 } from 'lucide-react';
import { adminFetch, type AdminUser } from './adminApi';

export function AdminFollowUpsView() {
  const [items, setItems] = useState<
    {
      id: number;
      enquiry_type: string;
      enquiry_id: number;
      due_date: string;
      due_time: string;
      notes: string;
      status: string;
      assigned_name: string | null;
    }[]
  >([]);

  const load = () => {
    adminFetch<{ items: typeof items }>('/api/admin/follow-ups').then((r) =>
      setItems(r.items)
    );
  };

  useEffect(() => {
    load();
  }, []);

  const toggleStatus = async (id: number, current: string) => {
    await adminFetch(`/api/admin/follow-ups/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        status: current === 'pending' ? 'completed' : 'pending',
      }),
    });
    load();
  };

  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  return (
    <div className="space-y-5">
      <h1 className="text-[24px] font-semibold text-[#171717]">Follow-ups</h1>
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] divide-y divide-[#F0F0F0]">
        {items.length === 0 ? (
          <p className="p-6 text-[14px] text-[#888888]">
            No follow-ups scheduled yet.
          </p>
        ) : (
          items.map((f) => {
            const overdue = f.status === 'pending' && f.due_date < today;
            return (
              <div
                key={f.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-[13px] font-semibold text-[#171717]">
                    <span className={overdue ? 'text-[#E32636]' : ''}>
                      {f.due_date} {f.due_time}
                    </span>{' '}
                    • {f.enquiry_type.toUpperCase()} #{f.enquiry_id}
                    {overdue && (
                      <span className="ml-2 px-2 py-0.5 rounded bg-[#E32636]/10 text-[#E32636] text-[11px]">
                        Overdue
                      </span>
                    )}
                  </p>
                  <p className="text-[13.5px] text-[#555555] mt-0.5">
                    {f.notes || 'Follow-up scheduled'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStatus(f.id, f.status)}
                  className={`inline-flex items-center gap-1.5 px-3.5 h-[34px] rounded-[8px] text-[12.5px] font-semibold cursor-pointer ${
                    f.status === 'completed'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-[#171717] text-white'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {f.status === 'completed' ? 'Completed' : 'Mark Complete'}
                  </span>
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export function AdminClientsView() {
  const [items, setItems] = useState<
    {
      id: number;
      name: string;
      company: string;
      email: string;
      phone: string;
      status: string;
      created_at: string;
    }[]
  >([]);

  useEffect(() => {
    adminFetch<{ items: typeof items }>('/api/admin/clients').then((r) =>
      setItems(r.items)
    );
  }, []);

  return (
    <div className="space-y-5">
      <h1 className="text-[24px] font-semibold text-[#171717]">Clients</h1>
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-[12px] font-semibold uppercase text-[#666666]">
              <th className="py-3 px-4">Client</th>
              <th className="py-3 px-4">Company</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Phone</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F0F0] text-[13.5px]">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-[#888888]">
                  No clients created yet. Convert an enquiry to add a client.
                </td>
              </tr>
            ) : (
              items.map((c) => (
                <tr key={c.id}>
                  <td className="py-3 px-4 font-semibold">{c.name}</td>
                  <td className="py-3 px-4">{c.company || '—'}</td>
                  <td className="py-3 px-4">{c.email}</td>
                  <td className="py-3 px-4">{c.phone || '—'}</td>
                  <td className="py-3 px-4">{c.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminContentView() {
  const [data, setData] = useState<{
    testimonials: {
      id: number;
      client_name: string;
      company: string;
      website: string;
      project_title: string;
      draft_summary: string;
      approval_status: string;
      is_published: number;
    }[];
    socials: {
      id: number;
      platform: string;
      label: string;
      url: string;
      is_enabled: number;
    }[];
    techCards: {
      id: number;
      title: string;
      description: string;
      status_label: string;
      button_label: string;
      destination: string;
      is_published: number;
    }[];
    contact: Record<string, string>;
  } | null>(null);
  const [msg, setMsg] = useState('');

  const load = () => {
    adminFetch<typeof data>('/api/admin/content').then(setData);
  };

  useEffect(() => {
    load();
  }, []);

  if (!data) return <p className="text-[14px] text-[#666666]">Loading CMS...</p>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-[24px] font-semibold text-[#171717]">
          Content Management
        </h1>
        <p className="text-[13.5px] text-[#666666]">
          Manage testimonials approval, footer social media links, and technology
          showcase cards.
        </p>
      </div>

      {msg && (
        <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-[13px] text-emerald-900">
          {msg}
        </div>
      )}

      {/* Social Media Links */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-4">
        <h2 className="text-[18px] font-semibold text-[#171717]">
          Footer Social Media Links
        </h2>
        <div className="space-y-3">
          {data.socials.map((s) => (
            <div
              key={s.id}
              className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-[8px] border border-[#E5E5E5]"
            >
              <span className="w-28 font-semibold text-[13.5px]">{s.label}</span>
              <input
                type="url"
                defaultValue={s.url}
                id={`social-url-${s.id}`}
                placeholder={`https://${s.platform}.com/...`}
                className="flex-1 h-[38px] px-3 rounded border border-[#DCDCDC] text-[13px]"
              />
              <button
                type="button"
                onClick={async () => {
                  const input = document.getElementById(
                    `social-url-${s.id}`
                  ) as HTMLInputElement;
                  await adminFetch(`/api/admin/content/socials/${s.id}`, {
                    method: 'PATCH',
                    body: JSON.stringify({
                      url: input.value.trim(),
                      is_enabled: Boolean(input.value.trim()),
                    }),
                  });
                  setMsg(`${s.label} updated.`);
                  load();
                }}
                className="px-4 h-[38px] rounded-[8px] bg-[#171717] text-white text-[13px] font-semibold cursor-pointer"
              >
                Save & {s.is_enabled ? 'Enabled' : 'Enable'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Project Testimonials */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-4">
        <h2 className="text-[18px] font-semibold text-[#171717]">
          Project Testimonials & Client Approval
        </h2>
        <div className="space-y-3">
          {data.testimonials.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-[10px] border border-[#E5E5E5] space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-[14.5px]">
                    {t.client_name} — {t.company}
                  </p>
                  <p className="text-[12.5px] text-[#666666]">{t.project_title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={t.approval_status}
                    onChange={async (e) => {
                      await adminFetch(`/api/admin/content/testimonials/${t.id}`, {
                        method: 'PATCH',
                        body: JSON.stringify({ approval_status: e.target.value }),
                      });
                      load();
                    }}
                    className="h-[34px] px-2.5 rounded border border-[#DCDCDC] text-[12.5px]"
                  >
                    <option value="pending_approval">Pending Client Approval</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminFetch(`/api/admin/content/testimonials/${t.id}`, {
                        method: 'PATCH',
                        body: JSON.stringify({ is_published: !t.is_published }),
                      });
                      load();
                    }}
                    className="px-3 h-[34px] rounded border border-[#E5E5E5] text-[12.5px] font-semibold cursor-pointer"
                  >
                    {t.is_published ? 'Published' : 'Unpublished'}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!window.confirm('Delete this entry?')) return;
                      await adminFetch(`/api/admin/content/testimonials/${t.id}`, {
                        method: 'DELETE',
                      });
                      load();
                    }}
                    className="p-2 text-[#E32636] cursor-pointer"
                    aria-label="Delete testimonial"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-[13px] text-[#555555]">{t.draft_summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Showcase Cards */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-4">
        <h2 className="text-[18px] font-semibold text-[#171717]">
          Technology Showcase Cards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.techCards.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-[10px] border border-[#E5E5E5] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[14px]">{c.title}</span>
                <button
                  type="button"
                  onClick={async () => {
                    await adminFetch(`/api/admin/content/tech-cards/${c.id}`, {
                      method: 'PATCH',
                      body: JSON.stringify({ is_published: !c.is_published }),
                    });
                    load();
                  }}
                  className="px-2.5 py-1 rounded border border-[#E5E5E5] text-[11.5px] font-semibold cursor-pointer"
                >
                  {c.is_published ? 'Published' : 'Hidden'}
                </button>
              </div>
              <p className="text-[12.5px] text-[#666666]">{c.description}</p>
              <p className="text-[11.5px] text-[#E32636]">
                {c.status_label} → {c.destination}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminActivityLogsView() {
  const [items, setItems] = useState<
    {
      id: number;
      actor_name: string;
      action: string;
      entity_type: string;
      details: string;
      ip_address: string;
      created_at: string;
    }[]
  >([]);

  useEffect(() => {
    adminFetch<{ items: typeof items }>('/api/admin/activity-logs').then((r) =>
      setItems(r.items)
    );
  }, []);

  return (
    <div className="space-y-5">
      <h1 className="text-[24px] font-semibold text-[#171717]">Activity Logs</h1>
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[650px]">
          <thead>
            <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-[12px] font-semibold uppercase text-[#666666]">
              <th className="py-3 px-4">Time</th>
              <th className="py-3 px-4">Actor</th>
              <th className="py-3 px-4">Action</th>
              <th className="py-3 px-4">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F0F0] text-[13px]">
            {items.map((a) => (
              <tr key={a.id}>
                <td className="py-2.5 px-4 text-[#666666] whitespace-nowrap">
                  {String(a.created_at).replace('T', ' ').slice(0, 19)}
                </td>
                <td className="py-2.5 px-4 font-semibold">{a.actor_name}</td>
                <td className="py-2.5 px-4">{a.action}</td>
                <td className="py-2.5 px-4 text-[#555555]">{a.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AdminSettingsView({ currentUser }: { currentUser: AdminUser }) {
  const [users, setUsers] = useState<
    { id: number; name: string; email: string; role: string; is_active: number }[]
  >([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('sales_manager');
  const [msg, setMsg] = useState('');

  const load = () => {
    adminFetch<{ users: typeof users }>('/api/admin/users').then((r) =>
      setUsers(r.users)
    );
  };

  useEffect(() => {
    if (currentUser.role === 'super_admin') load();
  }, [currentUser.role]);

  const handleCreateUser = async (e: FormEvent) => {
    e.preventDefault();
    setMsg('');
    try {
      await adminFetch('/api/admin/users', {
        method: 'POST',
        body: JSON.stringify({ name, email, password, role }),
      });
      setName('');
      setEmail('');
      setPassword('');
      setMsg('Administrator account created.');
      load();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Failed to create user.');
    }
  };

  const handleBackup = async () => {
    const res = await adminFetch<{ file: string }>('/api/admin/backup', {
      method: 'POST',
    });
    setMsg(`Database backup created: ${res.file}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold text-[#171717]">
          Settings & Administrators
        </h1>
        <button
          type="button"
          onClick={handleBackup}
          className="inline-flex items-center gap-2 px-4 h-[40px] rounded-[8px] bg-[#171717] text-white text-[13px] font-semibold cursor-pointer"
        >
          <Database className="w-4 h-4" />
          <span>Create DB Backup</span>
        </button>
      </div>

      {msg && (
        <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-[13px] text-emerald-900">
          {msg}
        </div>
      )}

      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-4">
        <h2 className="text-[16px] font-semibold">Add Administrator</h2>
        <form
          onSubmit={handleCreateUser}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        >
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="h-[40px] px-3 rounded border border-[#DCDCDC] text-[13.5px]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="h-[40px] px-3 rounded border border-[#DCDCDC] text-[13.5px]"
          />
          <input
            type="password"
            required
            minLength={10}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (10+ chars)"
            className="h-[40px] px-3 rounded border border-[#DCDCDC] text-[13.5px]"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="h-[40px] px-3 rounded border border-[#DCDCDC] text-[13.5px] bg-white"
          >
            <option value="sales_manager">Sales / Enquiry Manager</option>
            <option value="admin">Admin</option>
            <option value="super_admin">Super Admin</option>
          </select>
          <button
            type="submit"
            className="h-[40px] rounded bg-[#E32636] text-white text-[13.5px] font-semibold cursor-pointer"
          >
            Create User
          </button>
        </form>
      </div>

      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-[12px] font-semibold uppercase text-[#666666]">
              <th className="py-3 px-4">Name</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F0F0] text-[13.5px]">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="py-3 px-4 font-semibold">{u.name}</td>
                <td className="py-3 px-4">{u.email}</td>
                <td className="py-3 px-4">{u.role}</td>
                <td className="py-3 px-4">
                  {u.is_active ? 'Active' : 'Disabled'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
