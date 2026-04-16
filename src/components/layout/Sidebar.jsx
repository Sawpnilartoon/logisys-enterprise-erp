import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../../utils/cn";
import { LayoutDashboard, FileText, Truck, Users, Shield, ReceiptText } from "lucide-react";
import { useSelector } from "react-redux";

export const navigation = [
  { name: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard, roles: ["Admin", "Manager", "Operator", "Viewer"] },
  { name: "Inquiries", href: "/app/inquiries", icon: FileText, roles: ["Admin", "Manager", "Operator", "Viewer"] },
  { name: "Vendor Quotes", href: "/app/vendor-quotes", icon: Truck, roles: ["Admin", "Manager", "Operator", "Viewer"] },
  { name: "Users", href: "/app/users", icon: Users, roles: ["Admin"] },
  { name: "Roles", href: "/app/roles", icon: Shield, roles: ["Admin"] },
  { name: "Reports", href: "/app/reports", icon: ReceiptText, roles: ["Admin", "Manager", "Viewer"] },
];

export function Sidebar({ open, setOpen }) {
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const filteredNavigation = navigation.filter(item =>
    !item.roles || (user && item.roles.includes(user.role))
  );

  return (
    <div
      className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 transform bg-slate-950 transition-transform duration-300 lg:static lg:translate-x-0 border-r border-slate-800",
        open ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-slate-800/50">
        <h2 className="text-xl font-black tracking-tighter text-white">Logi<span className="text-blue-500">Sys</span> ERP</h2>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-6">
        <nav className="flex-1 space-y-2 px-3">
          {filteredNavigation.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white",
                  "group flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200"
                )}
                onClick={() => setOpen(false)}
              >
                <item.icon
                  className={cn(
                    isActive ? "text-white" : "text-slate-500 group-hover:text-blue-400",
                    "mr-3 h-5 w-5 shrink-0 transition-colors"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

