import { createContext, useContext, useState } from "react";

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [selectedSiteId, setSelectedSiteId] = useState("");
  const [selectedSiteName, setSelectedSiteName] = useState("");
  const [selectedTz, setSelectedTz] = useState("UTC");
  const [anchorDay, setAnchorDay] = useState(new Date());

  return (
    <DashboardContext.Provider
      value={{
        selectedSiteId,
        setSelectedSiteId,
        selectedSiteName,
        setSelectedSiteName,
        selectedTz,
        setSelectedTz,
        anchorDay,
        setAnchorDay,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => useContext(DashboardContext);
