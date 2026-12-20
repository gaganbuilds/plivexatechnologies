import { useCallback, useEffect, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { adminFetch, ENQUIRY_STATUSES } from './adminApi';
import { navigateTo } from '../utils/navigation';

interface EnquiryRow {
  id: number;
  enquiry_type: 'contact' | 'project';
  full_name: string;
  email: string;
  phone_number: string;
  company_name: string;
  context: string;
  source_page: string;
  status: string;
  assigned_name: string;
  created_at: string;
}

interface AdminEnquiriesViewProps {
  defaultType: 'all' | 'contact' | 'project';
}

export function AdminEnquiriesView({ defaultType }: AdminEnquiriesViewProps) {
  const [items, setItems] = useState<EnquiryRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');
  const [loading, setLoading] = useState(false);

  const buildQueryString = useCallback(() => {
    const p = new URLSearchParams();
    p.set('type', defaultType);
    p.set('page', String(page));
    p.set('pageSize', '15');
    p.set('sort', sort);
    if (search.trim()) p.set('search', search.trim());
    if (status) p.set('status', status);
    if (source) p.set('source', source);
    if (dateFrom) p.set('dateFrom', dateFrom);
    return p.toString();
  }, [defaultType, page, sort, search, status, source, dateFrom]);

  useEffect(() => {
    let active = true;
    adminFetch<{ items: EnquiryRow[]; total: number }>(
      `/api/admin/enquiries?${buildQueryString()}`
    )
      .then((res) => {
        if (!active) return;
        setItems(res.items);
        setTotal(res.total);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [buildQueryString]);

  const title =
    defaultType === 'contact'
      ? 'Contact Form Enquiries'
      : defaultType === 'project'
      ? 'Project & Service Enquiries'
      : 'All Enquiries';

  const totalPages = Math.max(1, Math.ceil(total / 15));

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold text-[#171717]">{title}</h1>
          <p className="text-[13.5px] text-[#666666]">
            {total} {total === 1 ? 'record' : 'records'} found
          </p>
        </div>

        <a
          href={`/api/admin/enquiries/export.csv?${buildQueryString()}`}
          className="inline-flex items-center gap-2 px-4 h-[40px] rounded-[8px] bg-white border border-[#E5E5E5] hover:border-[#E32636] text-[13.5px] font-semibold text-[#171717] hover:text-[#E32636] transition-colors"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export CSV</span>
        </a>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="lg:col-span-2 relative">
          <Search className="w-4 h-4 text-[#888888] absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company, service..."
            className="w-full h-[38px] pl-9 pr-3 rounded-[8px] border border-[#DCDCDC] text-[13.5px]"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-[38px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13.5px] bg-white"
        >
          <option value="">All Statuses</option>
          {ENQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="h-[38px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13.5px] bg-white"
        >
          <option value="">All Sources</option>
          <option value="contact">Contact Form</option>
          <option value="service">Service Enquiry</option>
          <option value="industry">Industry Enquiry</option>
          <option value="technology">Technology Enquiry</option>
          <option value="project_estimate">Project Estimate</option>
        </select>

        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          aria-label="From date"
          className="h-[38px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13px]"
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as 'newest' | 'oldest')}
          className="h-[38px] px-3 rounded-[8px] border border-[#DCDCDC] text-[13.5px] bg-white"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E5E5E5] rounded-[12px] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[820px]">
          <thead>
            <tr className="border-b border-[#E5E5E5] bg-[#FAFAFA] text-[12px] font-semibold uppercase tracking-wider text-[#666666]">
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Name / Company</th>
              <th className="py-3 px-4">Contact</th>
              <th className="py-3 px-4">Type & Context</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Assigned</th>
              <th className="py-3 px-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0F0F0] text-[13.5px]">
            {loading ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#888888]">
                  Loading enquiries...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[#888888]">
                  No enquiries match the selected filters.
                </td>
              </tr>
            ) : (
              items.map((row) => (
                <tr
                  key={`${row.enquiry_type}-${row.id}`}
                  onClick={() =>
                    navigateTo(
                      `/admin/enquiries/${row.id}?type=${row.enquiry_type}`
                    )
                  }
                  className="hover:bg-[#FAFAFA] cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 font-mono text-[12px] text-[#666666]">
                    #{row.id}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-[#171717]">
                      {row.full_name}
                    </p>
                    {row.company_name && (
                      <p className="text-[12px] text-[#666666]">
                        {row.company_name}
                      </p>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-[#171717]">{row.email}</p>
                    {row.phone_number && (
                      <p className="text-[12px] text-[#666666]">
                        {row.phone_number}
                      </p>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2 py-0.5 rounded bg-[#F4F4F5] text-[11px] font-semibold uppercase text-[#444444] mr-1.5">
                      {row.enquiry_type}
                    </span>
                    <span className="text-[#171717]">{row.context}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E32636]/[0.08] text-[#E32636] text-[12px] font-semibold">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#555555]">
                    {row.assigned_name || 'Unassigned'}
                  </td>
                  <td className="py-3 px-4 text-[#666666] whitespace-nowrap">
                    {String(row.created_at).slice(0, 10)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-[13px] text-[#666666]">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 rounded border border-[#E5E5E5] bg-white disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded border border-[#E5E5E5] bg-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
