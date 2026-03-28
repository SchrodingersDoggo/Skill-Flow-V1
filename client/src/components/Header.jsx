import React, { useEffect, useState } from "react";
import { Briefcase, Plus, Bell, ChevronDown, User, Settings, LogOut } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useNavigate, Link } from "react-router-dom";
import apiClient from "../api/axios";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [hasNotif, setHasNotif] = useState(true);

  useEffect(() => {
    let mounted = true;
    const getUser = async () => {
      try {
        const response = await apiClient.get("/auth/me");
        if (!mounted) return;
        setUser(response.data?.user || null);
      } catch (err) {
        if (!mounted) return;
        setUser(null);
      } finally {
        if (mounted) setLoadingUser(false);
      }
    };
    getUser();
    return () => { mounted = false; };
  }, []);

  const handleLogout = async () => {
    try {
      await apiClient.post("/user/logout");
    } catch (err) {
      setUser(null);
    } finally {
      window.location.reload();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/8 bg-[#08080c]/82 backdrop-blur-xl backdrop-saturate-180 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
      <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between px-6">

        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-7">

          <Link to="/" className="flex items-center gap-0 font-black tracking-tight leading-none select-none">
            <span className="font-black text-[1.35rem] text-violet-400 [font-family:'Syne',sans-serif]">Skill</span>
            <span className="mx-[3px] mb-[2px] h-[5px] w-[5px] shrink-0 self-center rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
            <span className="font-black text-[1.35rem] text-[#f1f0f5] [font-family:'Syne',sans-serif]">Flow</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <button className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.8125rem] font-medium text-white/50 transition-colors hover:bg-white/6 hover:text-white/90">
              <Briefcase size={14} className="opacity-55" />
              My Jobs
            </button>
          </nav>
        </div>

        
        <div className="flex items-center gap-1.5">
          {loadingUser ? null : user ? (
            <>
             
              <button className="hidden items-center gap-1.5 rounded-lg bg-violet-400 px-3.5 py-[7px] text-[0.8125rem] font-semibold text-[#0d0d10] shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_2px_12px_rgba(167,139,250,0.25)] transition-all hover:-translate-y-px hover:bg-violet-300 hover:shadow-[0_0_0_1px_rgba(167,139,250,0.6),0_4px_20px_rgba(167,139,250,0.35)] active:translate-y-0 sm:flex">
                <Plus size={13} strokeWidth={2.5} />
                Post a Job
              </button>

              
              <button
                aria-label="Notifications"
                className="relative grid h-9 w-9 place-items-center rounded-lg border border-white/8 bg-white/4 text-white/45 transition-colors hover:border-white/14 hover:bg-white/9 hover:text-white/85"
              >
                <Bell size={15} strokeWidth={1.75} />
                {hasNotif && (
                  <span className="absolute right-[7px] top-[7px] h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.7)] ring-[1.5px] ring-[#08080c]" />
                )}
              </button>

              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 rounded-[10px] border border-white/9 bg-white/4 py-1 pl-1 pr-2.5 transition-colors hover:border-white/15 hover:bg-white/8">
                    <Avatar className="h-7 w-7">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="bg-violet-400/15 text-[0.7rem] font-bold text-violet-400 [font-family:'Syne',sans-serif]">
                        {user.name?.[0]?.toUpperCase() ?? "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden flex-col text-left sm:flex">
                      <span className="text-[0.8rem] font-semibold leading-tight text-white/90">{user.name}</span>
                      <span className="mt-0.5 text-[0.65rem] font-medium uppercase tracking-widest text-white/35">{user.role}</span>
                    </div>
                    <ChevronDown size={13} className="text-white/30 transition-colors group-hover:text-white/60" />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-64 overflow-hidden rounded-2xl border border-white/9 bg-[#121218] p-0 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">

                  {/* User card */}
                  <div className="flex items-center gap-2.5 border-b border-white/7 px-4 py-3.5">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="bg-violet-400/15 text-[0.7rem] font-bold text-violet-400 [font-family:'Syne',sans-serif]">
                        {user.name?.[0]?.toUpperCase() ?? "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-[0.85rem] font-semibold text-white/90">{user.name}</div>
                      <div className="mt-0.5 text-[0.7rem] font-medium uppercase tracking-wider text-violet-400/80">{user.role}</div>
                    </div>
                  </div>

                  <div className="p-1.5">
                    <DropdownMenuItem onClick={()=> navigate("/profile")} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8125rem] font-medium text-white/60 transition-colors focus:bg-white/6 focus:text-white/90">
                      <User size={14} className="text-white/30" /> Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8125rem] font-medium text-white/60 transition-colors focus:bg-white/6 focus:text-white/90">
                      <Settings size={14} className="text-white/30" /> Settings
                    </DropdownMenuItem>
                  </div>

                  <DropdownMenuSeparator className="border-white/7" />

                  <div className="p-1.5">
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8125rem] font-medium text-red-400/80 transition-colors focus:bg-red-400/8 focus:text-red-400"
                    >
                      <LogOut size={14} className="text-red-400/50" /> Sign out
                    </DropdownMenuItem>
                  </div>

                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <button
              onClick={() => navigate("/authenticate")}
              className="rounded-lg border border-white/12 bg-white/7 px-4 py-[7px] text-[0.8125rem] font-semibold text-white/85 transition-colors hover:border-white/20 hover:bg-white/12 hover:text-white"
            >
              Sign in
            </button>
          )}
        </div>

      </div>
    </header>
  );
}