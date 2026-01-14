import { Outlet } from "react-router-dom";
import { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import BottomNav from "../components/BottomNav";
import MoreMenu from "../components/MoreMenu";

const DashboardLayout = () => {
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  return (
    <section className="dashboard-layout">
      <Header />

      <div className="dashboard-body">
        {/* Sidebar SOLO en desktop */}
        <div className="only-desktop">
          <Sidebar />
        </div>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>

      {/* BottomNav SOLO en móvil */}
      <div className="only-mobile">
        <BottomNav onOpenMore={() => setIsMoreOpen(true)} />
        <MoreMenu open={isMoreOpen} onClose={() => setIsMoreOpen(false)} />
      </div>
    </section>
  );
};

export default DashboardLayout;
