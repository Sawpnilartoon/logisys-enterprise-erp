import React from "react";
import { User, LogOut, Menu } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../store/features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export function Header({ setSidebarOpen }) {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 flex h-20 shrink-0 items-center justify-between gap-x-4 border-b border-slate-200/50 bg-white/70 backdrop-blur-xl px-4 sm:gap-x-6 sm:px-8">
      <div className="flex items-center gap-4 lg:hidden">
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-slate-100 rounded-xl"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-6 w-6 text-slate-600" />
        </Button>
      </div>
      
      <div className="hidden md:flex flex-col">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Logistics Network</span>
        <span className="text-sm font-bold text-slate-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
      </div>

      <div className="flex flex-1 items-center justify-end gap-x-4 lg:gap-x-6">
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block"></div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-12 flex items-center gap-3 px-2 hover:bg-slate-50 rounded-xl transition-all">
                <div className="hidden sm:flex flex-col text-right">
                  <span className="text-sm font-bold text-slate-900">{user?.name}</span>
                  <span className="text-[10px] font-medium text-slate-500 uppercase">{user?.role}</span>
                </div>
                <Avatar className="h-10 w-10 border-2 border-white shadow-md ring-2 ring-blue-50">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold">
                    {user?.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-2 shadow-2xl border-slate-100 rounded-2xl" align="end" forceMount>
              <DropdownMenuLabel className="font-normal p-4">
                <div className="flex flex-col space-y-2">
                  <p className="text-sm font-black text-slate-900 leading-none">{user?.name}</p>
                  <p className="text-xs font-medium text-slate-500">
                    {user?.email}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full">{user?.role}</span>
                    <span className="bg-slate-50 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">{user?.branch}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-slate-50" />
              <DropdownMenuItem className="rounded-xl py-3 cursor-pointer focus:bg-blue-50 focus:text-blue-700" onClick={() => navigate("/app/profile")}>
                <User className="mr-3 h-4 w-4" />
                <span className="font-bold">My Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl py-3 cursor-pointer focus:bg-red-50 focus:text-red-700" onClick={handleLogout}>
                <LogOut className="mr-3 h-4 w-4" />
                <span className="font-bold">Secure Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
