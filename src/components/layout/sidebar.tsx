"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Table2,
  BarChart3,
  Activity,
  ScatterChart,
  PieChart,
  Blocks,
  FolderKanban,
  Download,
  ChevronLeft,
  ChevronRight,
  Settings,
  LogOut,
  Sparkles,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard", shortcut: "D" },
  { label: "Data Explorer", icon: Table2, href: "/data-explorer", shortcut: "E" },
  { label: "Statistics", icon: BarChart3, href: "/statistics", shortcut: "S" },
  { label: "Distribution", icon: Activity, href: "/distribution", shortcut: "I" },
  { label: "Correlations", icon: ScatterChart, href: "/correlations", shortcut: "C" },
  { label: "Category Analysis", icon: PieChart, href: "/category", shortcut: "A" },
  { label: "Dashboard Builder", icon: Blocks, href: "/builder", shortcut: "B" },
  { label: "Project Studio", icon: FolderKanban, href: "/projects", shortcut: "P" },
  { label: "Export Center", icon: Download, href: "/export", shortcut: "X" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <TooltipProvider delay={0}>
      <motion.aside
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="relative flex flex-col h-screen border-r border-white/[0.08] bg-[oklch(0.11_0.02_285)] overflow-hidden shrink-0"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-16 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shrink-0 glow-purple-sm">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-lg font-bold tracking-tight text-gradient"
              >
                IKAI
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;

            const linkContent = (
              <Link
                href={item.href}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative
                  ${isActive
                    ? "bg-purple-500/15 text-white"
                    : "text-white/50 hover:text-white/80 hover:bg-white/[0.05]"
                  }
                `}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-purple-500/15 border border-purple-500/20"
                    transition={{ duration: 0.2 }}
                  />
                )}
                <Icon className={`w-[18px] h-[18px] shrink-0 relative z-10 ${isActive ? "text-purple-400" : ""}`} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium relative z-10 whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {!collapsed && (
                  <span className="ml-auto text-[10px] text-white/20 font-mono relative z-10">
                    {item.shortcut}
                  </span>
                )}
              </Link>
            );

            return collapsed ? (
              <Tooltip key={item.label}>
                <TooltipTrigger>{linkContent}</TooltipTrigger>
                <TooltipContent side="right" className="bg-zinc-900 border-white/10">
                  {item.label}
                </TooltipContent>
              </Tooltip>
            ) : (
              <div key={item.label}>{linkContent}</div>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="border-t border-white/[0.06] p-3 space-y-2">
          <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-white/40 hover:text-white/70 hover:bg-white/[0.05] transition-all w-full">
            <Settings className="w-[18px] h-[18px] shrink-0" />
            {!collapsed && <span className="text-sm">Settings</span>}
          </button>
          <div className="flex items-center gap-3 px-3 py-2">
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarFallback className="bg-gradient-to-br from-purple-600 to-violet-700 text-xs text-white">
                IK
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white/80 truncate">Analyst</p>
                <p className="text-xs text-white/30 truncate">analyst@ikai.io</p>
              </div>
            )}
            {!collapsed && (
              <LogOut className="w-4 h-4 text-white/30 hover:text-white/60 cursor-pointer shrink-0" />
            )}
          </div>
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-[18px] -right-3 w-6 h-6 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center hover:bg-zinc-700 transition-colors z-50"
        >
          {collapsed ? (
            <ChevronRight className="w-3 h-3 text-white/60" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-white/60" />
          )}
        </button>
      </motion.aside>
    </TooltipProvider>
  );
}
