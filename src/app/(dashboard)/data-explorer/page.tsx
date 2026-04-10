"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Pin,
  Eye,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  SlidersHorizontal,
  Download,
  Columns3,
  MoreVertical,
  Copy,
  Trash2,
  Edit3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

// Generate mock data
const columns = [
  { key: "id", label: "ID", type: "number", width: 80 },
  { key: "name", label: "Customer Name", type: "string", width: 180 },
  { key: "revenue", label: "Revenue", type: "currency", width: 130 },
  { key: "region", label: "Region", type: "string", width: 120 },
  { key: "score", label: "Score", type: "number", width: 100 },
  { key: "status", label: "Status", type: "badge", width: 110 },
  { key: "date", label: "Date", type: "date", width: 120 },
  { key: "growth", label: "Growth %", type: "percent", width: 110 },
];

const regions = ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East"];
const statuses = ["Active", "Inactive", "Pending", "Churned"];
const names = ["Acme Corp", "TechFlow Inc", "DataBridge", "CloudNine", "NexaPoint", "SkyLabs", "Quantum Systems", "Apex Digital", "Vertex AI", "Meridian Co"];

function generateRows(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: names[i % names.length],
    revenue: Math.round(Math.random() * 500000 + 10000),
    region: regions[Math.floor(Math.random() * regions.length)],
    score: Math.round(Math.random() * 100),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    date: new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString().split("T")[0],
    growth: Math.round((Math.random() * 40 - 10) * 10) / 10,
  }));
}

const allRows = generateRows(200);

const statusColors: Record<string, string> = {
  Active: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  Inactive: "bg-zinc-500/15 text-zinc-400 border-zinc-500/20",
  Pending: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Churned: "bg-red-500/15 text-red-400 border-red-500/20",
};

export default function DataExplorerPage() {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [filterChips, setFilterChips] = useState<string[]>([]);
  const [detailRow, setDetailRow] = useState<(typeof allRows)[0] | null>(null);
  const pageSize = 15;

  const filteredRows = useMemo(() => {
    let rows = allRows;
    if (search) {
      rows = rows.filter(
        (r) =>
          r.name.toLowerCase().includes(search.toLowerCase()) ||
          r.region.toLowerCase().includes(search.toLowerCase()) ||
          r.status.toLowerCase().includes(search.toLowerCase())
      );
    }
    filterChips.forEach((chip) => {
      if (statuses.includes(chip)) {
        rows = rows.filter((r) => r.status === chip);
      }
      if (regions.includes(chip)) {
        rows = rows.filter((r) => r.region === chip);
      }
    });
    if (sortKey) {
      rows = [...rows].sort((a, b) => {
        const aVal = a[sortKey as keyof typeof a];
        const bVal = b[sortKey as keyof typeof b];
        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortDir === "asc" ? aVal - bVal : bVal - aVal;
        }
        return sortDir === "asc"
          ? String(aVal).localeCompare(String(bVal))
          : String(bVal).localeCompare(String(aVal));
      });
    }
    return rows;
  }, [search, sortKey, sortDir, filterChips]);

  const totalPages = Math.ceil(filteredRows.length / pageSize);
  const pageRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const toggleRow = (id: number) => {
    setSelectedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === pageRows.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(pageRows.map((r) => r.id)));
    }
  };

  const addFilter = (chip: string) => {
    if (!filterChips.includes(chip)) {
      setFilterChips([...filterChips, chip]);
      setPage(1);
    }
  };

  const removeFilter = (chip: string) => {
    setFilterChips(filterChips.filter((c) => c !== chip));
    setPage(1);
  };

  const formatValue = (col: (typeof columns)[0], value: unknown) => {
    if (col.type === "currency") return `$${(value as number).toLocaleString()}`;
    if (col.type === "percent") return `${value}%`;
    if (col.type === "badge") {
      const s = value as string;
      return (
        <span className={`inline-flex px-2 py-0.5 rounded-md text-[11px] font-medium border ${statusColors[s] || ""}`}>
          {s}
        </span>
      );
    }
    return String(value);
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Data Explorer</h1>
        <p className="text-sm text-white/40 mt-1">Browse, filter, and analyze your datasets</p>
      </motion.div>

      {/* Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="glass rounded-2xl p-4"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <Input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search records..."
              className="pl-10 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/20 h-10 rounded-xl"
            />
          </div>

          {/* Filter buttons */}
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/60 hover:bg-white/[0.08] h-10 px-4 text-sm font-medium">
                <Filter className="w-3.5 h-3.5 mr-2" /> Status
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-white/10">
                {statuses.map((s) => (
                  <DropdownMenuItem key={s} onClick={() => addFilter(s)} className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                    {s}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/60 hover:bg-white/[0.08] h-10 px-4 text-sm font-medium">
                <SlidersHorizontal className="w-3.5 h-3.5 mr-2" /> Region
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-zinc-900 border-white/10">
                {regions.map((r) => (
                  <DropdownMenuItem key={r} onClick={() => addFilter(r)} className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                    {r}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="outline" className="rounded-xl border-white/[0.08] bg-white/[0.04] text-white/60 hover:bg-white/[0.08] h-10">
              <Download className="w-3.5 h-3.5 mr-2" /> Export
            </Button>
          </div>
        </div>

        {/* Filter chips + info */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs text-white/30">{filteredRows.length} records</span>
          {selectedRows.size > 0 && (
            <Badge variant="outline" className="text-[10px] border-purple-500/30 text-purple-400">
              {selectedRows.size} selected
            </Badge>
          )}
          {filterChips.map((chip) => (
            <button
              key={chip}
              onClick={() => removeFilter(chip)}
              className="flex items-center gap-1 px-2 py-1 rounded-lg bg-purple-500/15 text-purple-300 text-[11px] font-medium border border-purple-500/20 hover:bg-purple-500/25 transition-colors"
            >
              {chip}
              <X className="w-3 h-3" />
            </button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="px-4 py-3 w-10">
                  <Checkbox
                    checked={selectedRows.size === pageRows.length && pageRows.length > 0}
                    onCheckedChange={toggleAll}
                    className="border-white/20"
                  />
                </th>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className="px-4 py-3 text-left cursor-pointer group"
                    style={{ minWidth: col.width }}
                    onClick={() => toggleSort(col.key)}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white/40 uppercase tracking-wider">
                      {col.label}
                      {sortKey === col.key ? (
                        sortDir === "asc" ? (
                          <ChevronUp className="w-3 h-3 text-purple-400" />
                        ) : (
                          <ChevronDown className="w-3 h-3 text-purple-400" />
                        )
                      ) : (
                        <ArrowUpDown className="w-3 h-3 text-white/15 group-hover:text-white/30 transition-colors" />
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 w-10" />
              </tr>
            </thead>
            <tbody>
              {pageRows.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b border-white/[0.03] transition-colors cursor-pointer ${
                    selectedRows.has(row.id)
                      ? "bg-purple-500/[0.06]"
                      : "hover:bg-white/[0.02]"
                  }`}
                  onClick={() => setDetailRow(row)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedRows.has(row.id)}
                      onCheckedChange={() => toggleRow(row.id)}
                      className="border-white/20"
                    />
                  </td>
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 text-sm text-white/70">
                      {formatValue(col, row[col.key as keyof typeof row])}
                    </td>
                  ))}
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="p-1 rounded-lg hover:bg-white/[0.06] transition-colors">
                        <MoreVertical className="w-4 h-4 text-white/30" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-zinc-900 border-white/10">
                        <DropdownMenuItem className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                          <Eye className="w-3.5 h-3.5 mr-2" /> View
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                          <Edit3 className="w-3.5 h-3.5 mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                          <Copy className="w-3.5 h-3.5 mr-2" /> Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400 focus:text-red-300 focus:bg-red-500/10">
                          <Trash2 className="w-3.5 h-3.5 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06]">
          <span className="text-xs text-white/30">
            Showing {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, filteredRows.length)} of {filteredRows.length}
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(1)} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-white/[0.06] disabled:opacity-20 transition-all">
              <ChevronsLeft className="w-4 h-4 text-white/50" />
            </button>
            <button onClick={() => setPage(page - 1)} disabled={page === 1} className="p-1.5 rounded-lg hover:bg-white/[0.06] disabled:opacity-20 transition-all">
              <ChevronLeft className="w-4 h-4 text-white/50" />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const start = Math.max(1, Math.min(page - 2, totalPages - 4));
              const p = start + i;
              if (p > totalPages) return null;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                    p === page
                      ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                      : "text-white/40 hover:bg-white/[0.06]"
                  }`}
                >
                  {p}
                </button>
              );
            })}
            <button onClick={() => setPage(page + 1)} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-white/[0.06] disabled:opacity-20 transition-all">
              <ChevronRight className="w-4 h-4 text-white/50" />
            </button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages} className="p-1.5 rounded-lg hover:bg-white/[0.06] disabled:opacity-20 transition-all">
              <ChevronsRight className="w-4 h-4 text-white/50" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Row detail drawer */}
      <Sheet open={!!detailRow} onOpenChange={() => setDetailRow(null)}>
        <SheetContent className="bg-[oklch(0.14_0.02_285)] border-white/[0.08] w-[400px] sm:w-[540px]">
          <SheetHeader>
            <SheetTitle className="text-white">Record Details</SheetTitle>
          </SheetHeader>
          {detailRow && (
            <div className="mt-6 space-y-4">
              {columns.map((col) => (
                <div key={col.key} className="flex items-start justify-between py-2 border-b border-white/[0.04]">
                  <span className="text-xs text-white/40 uppercase tracking-wider">{col.label}</span>
                  <span className="text-sm text-white/80 text-right">
                    {formatValue(col, detailRow[col.key as keyof typeof detailRow])}
                  </span>
                </div>
              ))}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
