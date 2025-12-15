import React, { useEffect, useState } from "react";
import { fetchEntries } from "../api/entriesService";
import { useDashboard } from "../context/DashboardContext";
import useAuth from "../hooks/useAuth";
import { getZonedDayRangeUtcMillis } from "../utils/timezone";

const PAGE_SIZE = 10;

export default function EntriesPage() {
  const { domain } = useAuth();
  const { selectedSiteId, selectedTz, anchorDay } = useDashboard();

  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  useEffect(() => {
    if (!selectedSiteId || !selectedTz || !anchorDay) return;
    loadData(page);
  }, [page, selectedSiteId, selectedTz, anchorDay]);

  async function loadData(p) {
    setLoading(true);

    const { startUtc, endUtc } =
      getZonedDayRangeUtcMillis(selectedTz, anchorDay);

    const payload = {
      siteId: selectedSiteId,
      fromUtc: startUtc,
      toUtc: endUtc,
      pageNumber: p,
      pageSize: PAGE_SIZE,
    };

    try {
      const res = await fetchEntries(domain, payload);
      if (res.ok) {
        setData(res.data?.records || []);
        setTotal(res.data?.totalRecords || 0);
      }
    } catch (e) {
      console.error("Entries fetch error:", e);
    }

    setLoading(false);
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Crowd Entries</h2>

     
      <div className="border rounded-xl overflow-hidden bg-white shadow-sm">
        <table className="w-full border-collapse">
          <thead className="bg-slate-100 text-sm text-slate-700">
            <tr>
              <th className="p-4 text-left">Visitor</th>
              <th className="p-4 text-left">Gender</th>
              <th className="p-4 text-left">Entry Time</th>
              <th className="p-4 text-left">Exit Time</th>
              <th className="p-4 text-left">Dwell Time</th>
            </tr>
          </thead>

          <tbody className="text-sm">
            {loading ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-500">
                  Loading…
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-slate-500">
                  No entries available
                </td>
              </tr>
            ) : (
              data.map((v, i) => (
                <tr
                  key={i}
                  className="border-t hover:bg-slate-50 transition"
                >
                 
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-semibold">
                        {v.personName?.[0]?.toUpperCase() || "?"}
                      </div>
                      <div className="font-medium text-slate-900">
                        {v.personName}
                      </div>
                    </div>
                  </td>

                  
                  <td className="p-4">
                    <span className="text-xs font-semibold tracking-wide text-slate-600">
                      {(v.gender || "--").toUpperCase()}
                    </span>
                  </td>

                  <td className="p-4">{v.entryLocal}</td>
                  <td className="p-4">{v.exitLocal || "--"}</td>
                  <td className="p-4">
                    {v.dwellMinutes != null
                      ? `${v.dwellMinutes} min`
                      : "--"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-slate-600">
          Showing page <span className="font-medium">{page}</span> of{" "}
          <span className="font-medium">{totalPages}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-1.5 border rounded-md text-sm disabled:opacity-40 hover:bg-slate-100"
          >
            Prev
          </button>

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-1.5 border rounded-md text-sm disabled:opacity-40 hover:bg-slate-100"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
