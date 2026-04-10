"use client";

import dynamic from "next/dynamic";
import React from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */

const Plot = dynamic(() => import("./create-plot"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
    </div>
  ),
});

const darkLayout: Record<string, any> = {
  paper_bgcolor: "transparent",
  plot_bgcolor: "transparent",
  font: { color: "rgba(255,255,255,0.6)", family: "Inter, sans-serif", size: 11 },
  margin: { t: 30, r: 20, b: 40, l: 50 },
  xaxis: {
    gridcolor: "rgba(255,255,255,0.04)",
    zerolinecolor: "rgba(255,255,255,0.06)",
  },
  yaxis: {
    gridcolor: "rgba(255,255,255,0.04)",
    zerolinecolor: "rgba(255,255,255,0.06)",
  },
  colorway: [
    "#a855f7", "#8b5cf6", "#6366f1", "#ec4899", "#06b6d4",
    "#10b981", "#f59e0b", "#ef4444",
  ],
  showlegend: true,
  legend: { bgcolor: "transparent", font: { color: "rgba(255,255,255,0.5)" } },
};

interface PlotlyChartProps {
  data: any[];
  layout?: Record<string, any>;
  className?: string;
  style?: React.CSSProperties;
}

export default function PlotlyChart({ data, layout, className, style }: PlotlyChartProps) {
  return (
    <Plot
      data={data}
      layout={{
        ...darkLayout,
        ...layout,
        autosize: true,
        xaxis: { ...darkLayout.xaxis, ...(layout?.xaxis as object) },
        yaxis: { ...darkLayout.yaxis, ...(layout?.yaxis as object) },
      }}
      config={{
        responsive: true,
        displayModeBar: false,
      }}
      useResizeHandler
      className={className}
      style={{ width: "100%", height: "100%", ...style }}
    />
  );
}
