import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Mail,
  MessageCircle,
  Phone,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { adminFetch, ENQUIRY_STATUSES, type AdminUser } from './adminApi';
import { navigateTo } from '../utils/navigation';

interface AdminEnquiryDetailViewProps {
  enquiryId: string;
  enquiryType: 'contact' | 'project';
  currentUser: AdminUser;
}

export function AdminEnquiryDetailView({
  enquiryId,
  enquiryType,
  currentUser,
}: AdminEnquiryDetailViewProps) {
  const [data, setData] = useState<{
    type: 'contact' | 'project';
    record: Record<string, string | number | null>;
    notes: { id: number; author_name: string; note: string; created_at: string }[];
    followUps: {
      id: number;
      due_date: string;
      due_time: string;
      notes: string;
      status: string;
      assigned_name: string | null;
    }[];
    activity: { id: number; actor_name: string; action: string; details: string; created_at: string }[];
    admins: { id: number; name: string; role: string }[];
  } | null>(null);
  const [status, setStatus] = useState('');
  const [assignedTo, setAssignedTo] = useState<string>('');
  const [noteText, setNoteText] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [followNotes, setFollowNotes] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(() => {
    adminFetch<typeof data>(`/api/admin/enquiries/${enquiryType}/${enquiryId}`)
      .then((res) => {
        if (!res) return;
        setData(res);
        setStatus(String(res.record.status || 'New'));
        setAssignedTo(
          res.record.assigned_to ? String(res.record.assigned_to) : ''
        );
      })
      .catch((err) => setError(err.message));
  }, [enquiryType, enquiryId]);

  useEffect(() => {
    load();
  }, [load]);

  if (error) return <p className="text-[14px] text-[#E32636]">{error}</p>;
  if (!data) return <p className="text-[14px] text-[#666666]">Loading enquiry...</p>;

  const r = data.record;
  const email = String(r.email || r.business_email || '');
  const phone = String(r.phone_number || '');
  const digitsPhone = phone.replace(/[^\d]/g, '');

  const handleSaveStatus = async (nextStatus?: string) => {
    setMsg('');
    await adminFetch(`/api/admin/enquiries/${enquiryType}/${enquiryId}`, {
      method: 'PATCH',
      body: JSON.stringify({
        status: nextStatus || status,
        assignedTo: assignedTo ? Number(assignedTo) : null,
      }),
    });
    setMsg('Enquiry updated.');
    load();
  };

  const handleAddNote = async (e: FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    await adminFetch(`/api/admin/enquiries/${enquiryType}/${enquiryId}/notes`, {
      method: 'POST',
      body: JSON.stringify({ note: noteText.trim() }),
    });
    setNoteText('');
    load();
  };

  const handleAddFollowUp = async (e: FormEvent) => {
    e.preventDefault();
    if (!dueDate) return;
    await adminFetch('/api/admin/follow-ups', {
      method: 'POST',
      body: JSON.stringify({
        enquiryType,
        enquiryId: Number(enquiryId),
        dueDate,
        dueTime,
        notes: followNotes.trim(),
        assignedTo: assignedTo ? Number(assignedTo) : currentUser.id,
      }),
    });
    setDueDate('');
    setDueTime('');
    setFollowNotes('');
    load();
  };

  const handleConvertClient = async () => {
    try {
      await adminFetch('/api/admin/clients', {
        method: 'POST',
        body: JSON.stringify({
          name: String(r.full_name || ''),
          company: String(r.company_name || ''),
          email,
          phone,
          notes: `Converted from ${enquiryType} enquiry #${enquiryId}`,
          sourceEnquiryType: enquiryType,
          sourceEnquiryId: Number(enquiryId),
        }),
      });
      setMsg('Client created & enquiry marked Converted.');
      load();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Could not convert client.');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    await adminFetch(`/api/admin/enquiries/${enquiryType}/${enquiryId}`, {
      method: 'DELETE',
    });
    navigateTo('/admin/enquiries');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigateTo('/admin/enquiries')}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#666666] hover:text-[#171717] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Enquiries</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {phone && (
            <>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-1.5 px-3.5 h-[36px] rounded-[8px] bg-[#E32636] text-white text-[13px] font-semibold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
              {digitsPhone && (
                <a
                  href={`https://wa.me/${digitsPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 h-[36px] rounded-[8px] bg-[#25D366] text-white text-[13px] font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              )}
            </>
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 px-3.5 h-[36px] rounded-[8px] bg-white border border-[#E5E5E5] text-[13px] font-semibold text-[#171717]"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          )}
        </div>
      </div>

      {msg && (
        <div className="p-3 rounded-[8px] bg-emerald-50 border border-emerald-200 text-[13px] text-emerald-900">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E32636]">
                  {enquiryType} Enquiry #{enquiryId}
                </span>
                <h1 className="text-[22px] font-semibold text-[#171717] mt-1">
                  {String(r.full_name)}
                </h1>
                <p className="text-[13.5px] text-[#666666]">
                  {String(r.company_name || 'Individual / Unspecified')}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#E32636]/[0.08] text-[#E32636] text-[12.5px] font-semibold">
                {String(r.status)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#F0F0F0] text-[13.5px]">
              <div>
                <span className="text-[#888888]">Email:</span>{' '}
                <span className="font-medium text-[#171717]">{email}</span>
              </div>
              <div>
                <span className="text-[#888888]">Phone:</span>{' '}
                <span className="font-medium text-[#171717]">
                  {phone || '—'}
                </span>
              </div>
              <div>
                <span className="text-[#888888]">Submitted:</span>{' '}
                <span className="font-medium text-[#171717]">
                  {String(r.created_at).replace('T', ' ').slice(0, 16)}
                </span>
              </div>
              <div>
                <span className="text-[#888888]">Source Page:</span>{' '}
                <span className="font-medium text-[#171717]">
                  {String(r.source_page || r.source_page_url || '/')}
                </span>
              </div>
              {r.service_name && (
                <div>
                  <span className="text-[#888888]">Service:</span>{' '}
                  <span className="font-medium text-[#171717]">
                    {String(r.service_name)}
                  </span>
                </div>
              )}
              {r.industry_name && (
                <div>
                  <span className="text-[#888888]">Industry:</span>{' '}
                  <span className="font-medium text-[#171717]">
                    {String(r.industry_name)}
                  </span>
                </div>
              )}
              {r.technology_name && (
                <div>
                  <span className="text-[#888888]">Technology:</span>{' '}
                  <span className="font-medium text-[#171717]">
                    {String(r.technology_name)}
                  </span>
                </div>
              )}
              {r.project_budget && (
                <div>
                  <span className="text-[#888888]">Budget:</span>{' '}
                  <span className="font-medium text-[#171717]">
                    {String(r.project_budget)}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#F0F0F0]">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#888888] mb-1.5">
                Message / Project Description
              </p>
              <p className="text-[14px] leading-[1.65] text-[#171717] whitespace-pre-wrap">
                {String(r.message || r.project_description || '')}
              </p>
            </div>

            {r.source_type === 'project_estimate' &&
              (() => {
                try {
                  const parsed = JSON.parse(
                    String(r.estimate_details_json || '{}')
                  );
                  if (!parsed || Object.keys(parsed).length === 0) return null;
                  return (
                    <div className="pt-4 mt-2 border-t border-[#F0F0F0] bg-[#FAFAFA] rounded-[10px] p-4 space-y-2.5">
                      <p className="text-[12px] font-bold uppercase tracking-wider text-[#E32636]">
                        Project Estimate Breakdown
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13.5px]">
                        <div>
                          <span className="text-[#666666]">Project Type:</span>{' '}
                          <span className="font-semibold text-[#171717]">
                            {parsed.projectType || '—'}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#666666]">Estimated Budget:</span>{' '}
                          <span className="font-semibold text-[#E32636]">
                            {parsed.estimatedBudget || r.project_budget || '—'}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#666666]">Timeline:</span>{' '}
                          <span className="font-semibold text-[#171717]">
                            {parsed.timeline || '—'}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#666666]">Calculated Estimate:</span>{' '}
                          <span className="font-semibold text-[#171717]">
                            {parsed.calculatedEstimate || '—'}
                          </span>
                        </div>
                      </div>
                      {Array.isArray(parsed.requiredServices) &&
                        parsed.requiredServices.length > 0 && (
                          <div className="text-[13px]">
                            <span className="text-[#666666]">
                              Selected Capabilities:
                            </span>{' '}
                            <span className="font-medium text-[#171717]">
                              {parsed.requiredServices.join(', ')}
                            </span>
                          </div>
                        )}
                    </div>
                  );
                } catch {
                  return null;
                }
              })()}
          </div>

          {/* Internal Notes */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6">
            <h2 className="text-[16px] font-semibold text-[#171717] mb-3">
              Private Internal Notes
            </h2>
            <form onSubmit={handleAddNote} className="flex gap-2 mb-4">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add a private note..."
                className="flex-1 h-[40px] px-3.5 rounded-[8px] border border-[#DCDCDC] text-[13.5px]"
              />
              <button
                type="submit"
                className="px-4 h-[40px] rounded-[8px] bg-[#171717] text-white text-[13px] font-semibold cursor-pointer"
              >
                Add Note
              </button>
            </form>
            <div className="space-y-2.5">
              {data.notes.length === 0 ? (
                <p className="text-[13px] text-[#888888]">No internal notes yet.</p>
              ) : (
                data.notes.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-[8px] bg-[#F9F9FA] border border-[#E5E5E5]"
                  >
                    <div className="flex justify-between text-[11.5px] text-[#666666]">
                      <span className="font-semibold text-[#171717]">
                        {n.author_name}
                      </span>
                      <span>{String(n.created_at).slice(0, 16).replace('T', ' ')}</span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-[#171717]">{n.note}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-4">
            <h2 className="text-[16px] font-semibold text-[#171717]">
              Lead Workflow & Assignment
            </h2>

            <div>
              <label className="block text-[12px] font-semibold text-[#555555] mb-1">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-[40px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13.5px] bg-white"
              >
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[12px] font-semibold text-[#555555] mb-1">
                Assigned Administrator
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full h-[40px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13.5px] bg-white"
              >
                <option value="">Unassigned</option>
                {data.admins.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.role})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => handleSaveStatus()}
                className="px-4 h-[38px] rounded-[8px] bg-[#E32636] text-white text-[13px] font-semibold cursor-pointer"
              >
                Save Changes
              </button>

              {currentUser.role !== 'sales_manager' && (
                <button
                  type="button"
                  onClick={handleConvertClient}
                  className="inline-flex items-center gap-1.5 px-4 h-[38px] rounded-[8px] bg-emerald-600 text-white text-[13px] font-semibold cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Convert to Client</span>
                </button>
              )}

              {currentUser.role !== 'sales_manager' && (
                <button
                  type="button"
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1.5 px-3.5 h-[38px] rounded-[8px] border border-[#E5E5E5] hover:border-[#E32636] text-[#E32636] text-[13px] font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              )}
            </div>
          </div>

          {/* Schedule Follow-up */}
          <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-6 space-y-3">
            <h2 className="text-[16px] font-semibold text-[#171717]">
              Schedule Follow-up
            </h2>
            <form onSubmit={handleAddFollowUp} className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="date"
                  required
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="h-[38px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13px]"
                />
                <input
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  className="h-[38px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13px]"
                />
              </div>
              <input
                type="text"
                value={followNotes}
                onChange={(e) => setFollowNotes(e.target.value)}
                placeholder="Follow-up notes..."
                className="w-full h-[38px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13px]"
              />
              <button
                type="submit"
                className="w-full h-[38px] rounded-[8px] bg-[#171717] text-white text-[13px] font-semibold cursor-pointer"
              >
                Schedule Follow-up
              </button>
            </form>

            {data.followUps.length > 0 && (
              <div className="pt-3 border-t border-[#F0F0F0] space-y-2">
                {data.followUps.map((f) => (
                  <div key={f.id} className="text-[12.5px] p-2.5 rounded bg-[#F9F9FA]">
                    <span className="font-semibold text-[#E32636]">
                      {f.due_date} {f.due_time}
                    </span>{' '}
                    • <span>{f.status}</span>
                    {f.notes && <p className="text-[#555555] mt-0.5">{f.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
