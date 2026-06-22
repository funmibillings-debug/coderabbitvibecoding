import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppStoreProvider } from "@/context/AppStore";
import { AppShell } from "@/components/layout/AppShell";
import { Dashboard } from "@/pages/Dashboard";
import { AccountDetail } from "@/pages/AccountDetail";
import { ProjectBoard } from "@/pages/ProjectBoard";

export default function App() {
  return (
    <BrowserRouter>
      <AppStoreProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="accounts/:accountId" element={<AccountDetail />} />
            <Route path="board" element={<ProjectBoard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AppStoreProvider>
    </BrowserRouter>
  );
}
