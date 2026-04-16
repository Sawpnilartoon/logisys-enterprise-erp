import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Layout = () => {
  const navigate = useNavigate();
  const role = Cookies.get("userRole");

  const handleLogout = () => {
    Cookies.remove("userRole");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <header className="w-full border-b border-border bg-card shadow-sm px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-primary">Secure Dashboard</h1>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider bg-secondary px-2 py-0.5 rounded-md mt-1 inline-block">
            Role: {role}
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
        >
          Logout
        </button>
      </header>

      <main className="flex-1 p-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Renders the nested routes */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
