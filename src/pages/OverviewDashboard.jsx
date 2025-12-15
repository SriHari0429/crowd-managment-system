import React, { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { useDashboard } from "../context/DashboardContext";
import { callApi } from "../api/wrapper";
import { getZonedDayRangeUtcMillis } from "../utils/timezone";

import MetricCard from "../components/cards/MetricCard";
import OccupancyChart from "../components/charts/OccupancyChart";
import DemographicsChart from "../components/charts/DemographicsChart";
import DemographicsTimeline from "../components/charts/DemographicsTimeline";


export default function OverviewDashboard() {
  const { domain, token } = useAuth();

  const {
    selectedSiteId,
    selectedSiteName,
    selectedTz,
    anchorDay,
  } = useDashboard();

  const [fromUtc, setFromUtc] = useState("");
  const [toUtc, setToUtc] = useState("");


  const [rawDemographics, setRawDemographics] = useState([]);


  const [avgDwellMinutes, setAvgDwellMinutes] = useState(null);
  const [footfallCount, setFootfallCount] = useState(null);
  const [liveOccupancy, setLiveOccupancy] = useState(null);
  const [occupancyTS, setOccupancyTS] = useState([]);
  const [demSummary, setDemSummary] = useState({ malePct: 0, femalePct: 0 });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    if (!selectedTz || !anchorDay) return;
    try {
      const { startUtc, endUtc } =
        getZonedDayRangeUtcMillis(selectedTz, anchorDay);
      setFromUtc(startUtc);
      setToUtc(endUtc);
    } catch (e) {
      console.error("Timezone calculation error", e);
      setFromUtc("");
      setToUtc("");
    }
  }, [selectedTz, anchorDay]);


  useEffect(() => {
    if (!selectedSiteId || !fromUtc || !toUtc || !token || !domain) return;
    fetchAll();
   
  }, [selectedSiteId, fromUtc, toUtc, domain, token]);

  function buildPayload() {
    return {
      siteId: selectedSiteId,
      fromUtc: Number(fromUtc),
      toUtc: Number(toUtc),
    };
  }


async function fetchAll() {
  setError("");
  setLoading(true);

  const payload = buildPayload();
  console.log("Overview payload:", payload);

  try {
  
    const dwellRes = await callApi(
      domain,
      "/api/analytics/dwell",
      "POST",
      payload
    );
    console.log("DWELL RAW:", dwellRes);

    setAvgDwellMinutes(
      Number(dwellRes?.data?.avgDwellMinutes ?? null)
    );

    
    const footRes = await callApi(
      domain,
      "/api/analytics/footfall",
      "POST",
      payload
    );
    console.log("FOOTFALL RAW:", footRes);

    setFootfallCount(
      Number(footRes?.data?.footfall ?? null)
    );

    const occRes = await callApi(
      domain,
      "/api/analytics/occupancy",
      "POST",
      payload
    );
    console.log("OCCUPANCY RAW:", occRes);

    const occBuckets = occRes?.data?.buckets ?? [];

   
    const occupancySeries = occBuckets.map(b => ({
      ts: b.local ?? b.utc,    
      value: Number(b.avg ?? 0)
    }));

    setOccupancyTS(occupancySeries);

    
    const latestValidBucket = [...occBuckets]
      .reverse()
      .find(b => Number(b.avg) > 0);

    setLiveOccupancy(
      latestValidBucket ? Number(latestValidBucket.avg) : 0
    );

   
    const demRes = await callApi(
      domain,
      "/api/analytics/demographics",
      "POST",
      payload
    );
    console.log("DEMOGRAPHICS RAW:", demRes);

    const demBuckets = demRes?.data?.buckets ?? [];

    
    let maleTotal = 0;
    let femaleTotal = 0;

    demBuckets.forEach(b => {
      maleTotal += Number(b.male ?? 0);
      femaleTotal += Number(b.female ?? 0);
    });

    const total = maleTotal + femaleTotal || 1;

    setDemSummary({
      malePct: Math.round((maleTotal / total) * 100),
      femalePct: Math.round((femaleTotal / total) * 100),
    });

 
    const demTimeline = demBuckets
  .filter(b => Number(b.male) > 0 || Number(b.female) > 0)
  .map(b => ({
    ts: b.local ?? b.utc,
    male: Number(b.male ?? 0),
    female: Number(b.female ?? 0),
  }));

setRawDemographics(demTimeline);



  } catch (err) {
    console.error("Overview fetch error", err);
    setError("Failed to load overview");
  } finally {
    setLoading(false);
  }
}




  const display = (v, d = 1) =>
    v == null || isNaN(v) ? "—" : Number(v).toFixed(d);

  return (
    <div className="p-5">
      <h2 className="mb-3 text-lg font-semibold">Overview</h2>

  
      <div className="flex gap-4 mb-5">
        <MetricCard
          title="Live Occupancy"
          value={liveOccupancy ?? "—"}
          sub={selectedSiteName || selectedSiteId}
        />
        <MetricCard
          title="Today's Footfall"
          value={footfallCount ?? "—"}
          sub="Visitors today"
        />
        <MetricCard
          title="Avg Dwell (min)"
          value={display(avgDwellMinutes)}
          sub="Average dwell time"
        />
      </div>

 
      <div className="bg-slate-50 rounded-lg p-4 mb-5">
        <div className="flex justify-between mb-2">
          <div className="font-medium">Overall Occupancy</div>
          <div className="text-slate-500">{selectedSiteName}</div>
        </div>
        <OccupancyChart series={occupancyTS} height={260} />
      </div>


      <div className="grid grid-cols-[360px_1fr] gap-4">
        <div className="bg-white rounded-lg p-4">
  <div className="font-medium mb-3">Demographics</div>

  <DemographicsChart
    male={demSummary.malePct}
    female={demSummary.femalePct}
    timeseries={rawDemographics}
  />
</div>


        <div className="bg-white rounded-lg p-4">
  <div className="flex justify-between mb-2">
    <div className="font-medium">Demographics Analysis</div>
    <div className="flex gap-4 text-sm text-slate-500">
      <span className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-[#7fb7b2]" />
        Male
      </span>
      <span className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-[#bfe6e1]" />
        Female
      </span>
    </div>
  </div>

  <DemographicsTimeline series={rawDemographics} height={280} />
</div>
      </div>

      {loading && <div className="mt-4">Loading overview…</div>}
      {error && <div className="mt-4 text-red-600">{error}</div>}
    </div>
  );
}
