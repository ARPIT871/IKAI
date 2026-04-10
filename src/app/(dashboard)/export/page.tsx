"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  FileText,
  FileSpreadsheet,
  FileCode,
  File,
  Eye,
  Link2,
  Copy,
  Check,
  Clock,
  CheckCircle2,
  Loader2,
  BarChart3,
  Calendar,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ExportFormat {
  id: string;
  label: string;
  ext: string;
  icon: typeof FileText;
  color: string;
  description: string;
}

const formats: ExportFormat[] = [
  { id: "csv", label: "CSV", ext: ".csv", icon: FileSpreadsheet, color: "from-emerald-600 to-teal-600", description: "Comma-separated values, universal compatibility" },
  { id: "excel", label: "Excel", ext: ".xlsx", icon: FileSpreadsheet, color: "from-green-600 to-emerald-600", description: "Microsoft Excel workbook with formatting" },
  { id: "txt", label: "Text", ext: ".txt", icon: FileText, color: "from-blue-600 to-cyan-600", description: "Plain text file with tab delimiters" },
  { id: "pdf", label: "PDF Report", ext: ".pdf", icon: File, color: "from-red-600 to-rose-600", description: "Formatted report with charts and analysis" },
];

interface ExportHistory {
  id: string;
  name: string;
  format: string;
  size: string;
  date: string;
  status: "completed" | "generating";
}

const history: ExportHistory[] = [
  { id: "e1", name: "Q4 Revenue Analysis", format: "PDF", size: "2.4 MB", date: "2 hours ago", status: "completed" },
  { id: "e2", name: "Customer Data Export", format: "CSV", size: "8.7 MB", date: "5 hours ago", status: "completed" },
  { id: "e3", name: "Weekly KPI Report", format: "Excel", size: "1.2 MB", date: "1 day ago", status: "completed" },
  { id: "e4", name: "Full Dataset Backup", format: "CSV", size: "—", date: "Just now", status: "generating" },
];

const reports = [
  { name: "Executive Summary", pages: 12, charts: 8, updated: "Today" },
  { name: "Data Quality Report", pages: 6, charts: 4, updated: "Yesterday" },
  { name: "Monthly KPI Digest", pages: 18, charts: 14, updated: "3 days ago" },
];

export default function ExportPage() {
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exported, setExported] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleExport = (formatId: string) => {
    setSelectedFormat(formatId);
    setExporting(true);
    setExported(false);
    setTimeout(() => {
      setExporting(false);
      setExported(true);
      setTimeout(() => setExported(false), 3000);
    }, 2000);
  };

  const copyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Export Center</h1>
        <p className="text-sm text-white/40 mt-1">Generate reports and export data</p>
      </motion.div>

      {/* Report preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <h2 className="text-lg font-semibold text-white/80 mb-4">Generated Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reports.map((report, i) => (
            <motion.div
              key={report.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="glass rounded-2xl p-5 glass-hover group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-white/80 mb-1">{report.name}</h3>
              <div className="flex items-center gap-3 text-xs text-white/30">
                <span>{report.pages} pages</span>
                <span>{report.charts} charts</span>
              </div>
              <div className="flex items-center gap-1 mt-3 text-xs text-white/20">
                <Calendar className="w-3 h-3" /> Updated {report.updated}
              </div>
              <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="outline" size="sm" className="rounded-lg border-white/[0.08] text-white/50 hover:text-white/70 text-xs h-7">
                  <Eye className="w-3 h-3 mr-1" /> Preview
                </Button>
                <Button variant="outline" size="sm" className="rounded-lg border-white/[0.08] text-white/50 hover:text-white/70 text-xs h-7">
                  <Download className="w-3 h-3 mr-1" /> Download
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Export format cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-lg font-semibold text-white/80 mb-4">Export Formats</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {formats.map((format, i) => (
            <motion.div
              key={format.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className={`glass rounded-2xl p-5 cursor-pointer transition-all group ${
                selectedFormat === format.id ? "border-purple-500/30 bg-purple-500/[0.06]" : "glass-hover"
              }`}
              onClick={() => handleExport(format.id)}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${format.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <format.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-sm font-semibold text-white/80">{format.label}</h3>
              <p className="text-xs text-white/30 mt-1 leading-relaxed">{format.description}</p>
              <div className="flex items-center justify-between mt-4">
                <Badge variant="outline" className="text-[10px] border-white/10 text-white/30">
                  {format.ext}
                </Badge>
                {exporting && selectedFormat === format.id ? (
                  <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                ) : exported && selectedFormat === format.id ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Download className="w-4 h-4 text-white/30 group-hover:text-white/50 transition-colors" />
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Share section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass rounded-2xl p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <Share2 className="w-4 h-4 text-white/40" />
          <h3 className="text-sm font-semibold text-white/70">Share Report Link</h3>
        </div>
        <div className="flex gap-2">
          <div className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 flex items-center">
            <Link2 className="w-4 h-4 text-white/30 mr-2 shrink-0" />
            <span className="text-sm text-white/40 truncate">https://ikai.io/reports/q4-revenue-abc123</span>
          </div>
          <Button
            onClick={copyLink}
            variant="outline"
            className="rounded-xl border-white/[0.08] bg-white/[0.04] text-white/60 hover:bg-white/[0.08] shrink-0"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </Button>
        </div>
      </motion.div>

      {/* Export history */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <h2 className="text-lg font-semibold text-white/80 mb-4">Export History</h2>
        <div className="glass rounded-2xl overflow-hidden">
          {history.map((item, i) => (
            <div
              key={item.id}
              className={`flex items-center justify-between px-5 py-4 ${
                i < history.length - 1 ? "border-b border-white/[0.04]" : ""
              } hover:bg-white/[0.02] transition-colors`}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center">
                  <FileText className="w-4 h-4 text-white/40" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/70">{item.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant="outline" className="text-[10px] border-white/10 text-white/30">
                      {item.format}
                    </Badge>
                    <span className="text-xs text-white/20">{item.size}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-white/30 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {item.date}
                </span>
                {item.status === "generating" ? (
                  <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                ) : (
                  <Button variant="ghost" size="sm" className="text-white/40 hover:text-white/70 h-8 rounded-lg">
                    <Download className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
