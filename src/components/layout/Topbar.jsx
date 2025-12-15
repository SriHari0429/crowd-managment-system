import React, { useEffect, useState, useRef } from "react";
import { useDashboard } from "../../context/DashboardContext";
import useAuth from "../../hooks/useAuth";
import { callApi } from "../../api/wrapper";
import {
  FiChevronDown,
  FiChevronUp,
  FiBell,
  FiUser,
} from "react-icons/fi";

export default function Topbar() {
  const { domain, token, user } = useAuth();
  const {
    selectedSiteId,
    setSelectedSiteId,
    setSelectedSiteName,
    setSelectedTz,
  } = useDashboard();

  const [sites, setSites] = useState([]);
  const [siteOpen, setSiteOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const siteRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    async function loadSites() {
      if (!domain || !token) return;
      const res = await callApi(domain, "/api/sites", "GET");
      if (res.ok) setSites(res.data || []);
    }
    loadSites();
  }, [domain, token]);


  useEffect(() => {
    function handleClick(e) {
      if (siteRef.current && !siteRef.current.contains(e.target)) {
        setSiteOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function selectSite(site) {
    const id = site.id || site.siteId || site._id;
    setSelectedSiteId(id);
    setSelectedSiteName(site.name || site.siteName);
    setSelectedTz(site.timezone || site.tz || "UTC");
    setSiteOpen(false);
  }

  const selectedSite =
    sites.find(s => (s.id || s.siteId || s._id) === selectedSiteId) || {};

  return (
    <header className="sticky top-0 z-30 border-b bg-white">
      <div className="flex items-center justify-between h-16 px-6">

       
        <div className="flex items-center gap-4">
          
          <div className="text-lg font-semibold text-slate-900">
            Crowd Solutions
          </div>

          
          <div className="h-6 w-px bg-slate-300" />

         
          <div ref={siteRef} className="relative">
            <button
              onClick={() => setSiteOpen(v => !v)}
              className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              <span>
                {selectedSite.name || selectedSite.siteName || "Select Site"}
              </span>

              <span className="text-slate-400 flex items-center">
                {siteOpen ? (
                  <FiChevronUp size={16} />
                ) : (
                  <FiChevronDown size={16} />
                )}
              </span>
            </button>

            {siteOpen && (
              <div className="absolute left-0 mt-2 w-56 rounded-md border bg-white shadow-lg">
                {sites.map(site => {
                  const id = site.id || site.siteId || site._id;
                  return (
                    <button
                      key={id}
                      onClick={() => selectSite(site)}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-slate-100"
                    >
                      {site.name || site.siteName}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        
        <div className="flex items-center gap-4">
          
          <div className="flex items-center justify-center w-10 h-10 rounded-full border text-sm font-medium text-teal-600">
            En
          </div>

          
          <button className="relative text-slate-600 hover:text-slate-900">
            <FiBell size={20} />
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          
          <div ref={profileRef} className="relative">
            <button
              onClick={() => setProfileOpen(v => !v)}
              className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center"
            >
              {user?.email ? (
                <span className="text-sm font-semibold text-slate-700">
                  {user.email[0].toUpperCase()}
                </span>
              ) : (
                <FiUser size={16} className="text-slate-600" />
              )}
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-lg border bg-white shadow-lg">
                <div className="px-4 py-3 border-b">
                  <div className="text-sm font-medium text-slate-900">
                    Logged in as
                  </div>
                  <div className="text-xs text-slate-500 truncate">
                    {user?.email}
                  </div>
                </div>

                <button className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100">
                  Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </header>
  );
}
