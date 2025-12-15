import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import OverviewDashboard from "./pages/OverviewDashboard";
import EntriesPage from "./pages/EntriesPage";
import Layout from "./components/layout/Layout";
import useAuth from "./hooks/useAuth";

function Protected({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

     
        <Route path="/" element={<Navigate to="/login" replace />} />

      
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <Protected>
              <Layout />
            </Protected>
          }
        >
          <Route path="/dashboard" element={<OverviewDashboard />} />
          <Route path="/entries" element={<EntriesPage />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
