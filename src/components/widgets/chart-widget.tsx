"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Minimize2, Download, RefreshCw, Filter, X } from "lucide-react";
import PlotlyChart from "@/components/charts/plotly-chart";

/* eslint-disable @typescript-eslint/no-explicit-any */

interface ChartWidgetProps {
  title: string;
  subtitle?: string;
  data: any[];
  layout?: Record<string, any>;
  filters?: string[];
}

export default function ChartWidget({ title, subtitle, data, layout, filters }: ChartWidgetProps) {
  const [fullscreen, setFullscreen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const chart = (
    <PlotlyChart
      data={data}
      layout={layout}
      style={{ height: fullscreen ? "calc(100vh - 120px)" : "280px" }}
    />
  );

  return (
    <>
      <div className="glass rounded-2xl overflow-hidden glass-hover group">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <div>
            <h3 className="text-sm font-semibold text-white/80">{title}</h3>
            {subtitle && <p className="text-xs text-white/30 mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {filters && filters.length > 0 && (
              <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
                <Filter className="w-3.5 h-3.5 text-white/40" />
              </button>
            )}
            <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
              <RefreshCw className="w-3.5 h-3.5 text-white/40" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
              <Download className="w-3.5 h-3.5 text-white/40" />
            </button>
            <button
              onClick={() => setFullscreen(true)}
              className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 text-white/40" />
            </button>
          </div>
        </div>

        {/* Filters */}
        {filters && filters.length > 0 && (
          <div className="flex gap-1.5 px-5 pb-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(activeFilter === f ? null : f)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  activeFilter === f
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    : "bg-white/[0.04] text-white/40 border border-transparent hover:bg-white/[0.06]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Chart */}
        <div className="px-2 pb-2">{chart}</div>
      </div>

      {/* Fullscreen modal */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                {subtitle && <p className="text-sm text-white/40">{subtitle}</p>}
              </div>
              <button
                onClick={() => setFullscreen(false)}
                className="p-2 rounded-lg hover:bg-white/[0.1] transition-colors"
              >
                <X className="w-5 h-5 text-white/60" />
              </button>
            </div>
            <div className="flex-1 p-4">{chart}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
