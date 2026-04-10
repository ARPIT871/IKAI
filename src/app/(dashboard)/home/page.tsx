"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileSpreadsheet,
  FileText,
  FileCode,
  BarChart3,
  Sparkles,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  MoreVertical,
  Trash2,
  RotateCcw,
  ArrowRight,
  FolderOpen,
  Plus,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";

interface UploadedFile {
  id: string;
  name: string;
  type: "csv" | "excel" | "json" | "txt";
  size: string;
  timestamp: string;
  status: "processing" | "ready" | "failed";
  progress?: number;
}

const mockFiles: UploadedFile[] = [
  { id: "1", name: "sales_q4_2025.csv", type: "csv", size: "2.4 MB", timestamp: "2 hours ago", status: "ready" },
  { id: "2", name: "customer_segments.xlsx", type: "excel", size: "8.1 MB", timestamp: "5 hours ago", status: "ready" },
  { id: "3", name: "api_logs_march.json", type: "json", size: "14.2 MB", timestamp: "1 day ago", status: "processing", progress: 67 },
  { id: "4", name: "survey_responses.csv", type: "csv", size: "1.1 MB", timestamp: "2 days ago", status: "failed" },
];

const fileIcons = {
  csv: FileSpreadsheet,
  excel: FileSpreadsheet,
  json: FileCode,
  txt: FileText,
};

const fileColors = {
  csv: "text-emerald-400",
  excel: "text-green-400",
  json: "text-amber-400",
  txt: "text-blue-400",
};

const statusConfig = {
  ready: { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10", label: "Ready" },
  processing: { icon: Loader2, color: "text-amber-400", bg: "bg-amber-500/10", label: "Processing" },
  failed: { icon: XCircle, color: "text-red-400", bg: "bg-red-500/10", label: "Failed" },
};

export default function HomePage() {
  const [files, setFiles] = useState<UploadedFile[]>(mockFiles);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    simulateUpload();
  }, []);

  const simulateUpload = () => {
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setUploading(false);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
          return 100;
        }
        return p + 10;
      });
    }, 200);
  };

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center glow-purple-sm">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome to IKAI</h1>
            <p className="text-sm text-white/40">Your analytics workspace is ready</p>
          </div>
        </div>
      </motion.div>

      {/* Quick action cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { title: "New Analysis", desc: "Start from scratch", icon: Plus, color: "from-purple-600 to-violet-600" },
          { title: "View Dashboard", desc: "KPI overview", icon: BarChart3, color: "from-blue-600 to-cyan-600" },
          { title: "Recent Projects", desc: "Continue working", icon: FolderOpen, color: "from-emerald-600 to-teal-600" },
          { title: "Trending Insights", desc: "AI recommendations", icon: TrendingUp, color: "from-amber-600 to-orange-600" },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
            className="glass rounded-2xl p-5 glass-hover cursor-pointer group"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
              <card.icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-sm font-semibold text-white/80 mb-1">{card.title}</h3>
            <p className="text-xs text-white/30">{card.desc}</p>
            <ArrowRight className="w-4 h-4 text-white/20 mt-3 group-hover:text-white/50 group-hover:translate-x-1 transition-all" />
          </motion.div>
        ))}
      </motion.div>

      {/* Upload zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-lg font-semibold text-white/80 mb-4">Upload Data</h2>
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 ${
            dragActive
              ? "border-purple-500/60 bg-purple-500/10"
              : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15] hover:bg-white/[0.03]"
          }`}
        >
          <div className="flex flex-col items-center py-12 px-6">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all ${
              dragActive ? "bg-purple-500/20 scale-110" : "bg-white/[0.04]"
            }`}>
              <Upload className={`w-7 h-7 transition-colors ${dragActive ? "text-purple-400" : "text-white/30"}`} />
            </div>
            <p className="text-sm font-medium text-white/60 mb-1">
              {dragActive ? "Drop files here" : "Drag & drop files here"}
            </p>
            <p className="text-xs text-white/30 mb-4">CSV, Excel, JSON, TXT — up to 50MB</p>
            <Button
              onClick={simulateUpload}
              variant="outline"
              className="rounded-xl border-white/[0.1] bg-white/[0.04] text-white/60 hover:bg-white/[0.08] hover:text-white/80"
            >
              Browse files
            </Button>
          </div>

          {/* Upload progress overlay */}
          <AnimatePresence>
            {uploading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center"
              >
                <Loader2 className="w-8 h-8 text-purple-400 animate-spin mb-3" />
                <p className="text-sm text-white/70 mb-2">Uploading...</p>
                <div className="w-48">
                  <Progress value={uploadProgress} className="h-1.5 bg-white/[0.06]" />
                </div>
                <p className="text-xs text-white/30 mt-1">{uploadProgress}%</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Success toast */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-emerald-400">File uploaded successfully!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* File cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white/80">Recent Files</h2>
          <button className="text-xs text-purple-400 hover:text-purple-300 transition-colors">View all</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {files.map((file, i) => {
            const FileIcon = fileIcons[file.type];
            const StatusIcon = statusConfig[file.status].icon;
            return (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className="glass rounded-xl p-4 glass-hover group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
                    <FileIcon className={`w-5 h-5 ${fileColors[file.type]}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white/80 truncate">{file.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-white/30">{file.size}</span>
                      <span className="text-xs text-white/20">·</span>
                      <span className="text-xs text-white/30 flex items-center gap-1">
                        <Clock className="w-3 h-3" />{file.timestamp}
                      </span>
                    </div>
                    {file.status === "processing" && file.progress && (
                      <div className="mt-2">
                        <Progress value={file.progress} className="h-1 bg-white/[0.06]" />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium ${statusConfig[file.status].bg} ${statusConfig[file.status].color}`}>
                      <StatusIcon className={`w-3 h-3 ${file.status === "processing" ? "animate-spin" : ""}`} />
                      {statusConfig[file.status].label}
                    </span>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="p-1 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white/[0.06] transition-all">
                        <MoreVertical className="w-4 h-4 text-white/40" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-zinc-900 border-white/10">
                        <DropdownMenuItem className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                          <BarChart3 className="w-3.5 h-3.5 mr-2" /> Analyze
                        </DropdownMenuItem>
                        {file.status === "failed" && (
                          <DropdownMenuItem className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                            <RotateCcw className="w-3.5 h-3.5 mr-2" /> Retry
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem className="text-red-400 focus:text-red-300 focus:bg-red-500/10">
                          <Trash2 className="w-3.5 h-3.5 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
