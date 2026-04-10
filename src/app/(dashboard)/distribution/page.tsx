"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ChartWidget from "@/components/widgets/chart-widget";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const variables = ["Revenue", "Score", "Age", "Sessions", "Conversion Rate"];

function generateHistogram() {
  return [{
    type: "histogram" as const,
    x: Array.from({ length: 500 }, () => Math.random() * 100 + Math.random() * 50),
    marker: { color: "rgba(168,85,247,0.5)", line: { color: "rgba(168,85,247,0.8)", width: 1 } },
    nbinsx: 35,
  }];
}

function generateViolin() {
  const groups = ["Q1", "Q2", "Q3", "Q4"];
  return groups.map((q) => ({
    type: "violin" as const,
    name: q,
    y: Array.from({ length: 100 }, () => Math.random() * 80 + Math.random() * 40),
    box: { visible: true },
    meanline: { visible: true },
  }));
}

function generateECDF() {
  const sorted = Array.from({ length: 200 }, () => Math.random() * 100).sort((a, b) => a - b);
  return [{
    type: "scatter" as const,
    mode: "lines" as const,
    x: sorted,
    y: sorted.map((_, i) => (i + 1) / sorted.length),
    line: { color: "rgba(168,85,247,0.8)", width: 2, shape: "hv" as const },
  }];
}

function generateDensityHeatmap() {
  const n = 500;
  return [{
    type: "histogram2d" as const,
    x: Array.from({ length: n }, () => Math.random() * 100),
    y: Array.from({ length: n }, () => Math.random() * 100),
    colorscale: [
      [0, "rgba(20,0,40,0.8)"],
      [0.25, "rgba(80,0,140,0.8)"],
      [0.5, "rgba(140,50,200,0.8)"],
      [0.75, "rgba(180,100,240,0.8)"],
      [1, "rgba(220,180,255,0.9)"],
    ],
    nbinsx: 25,
    nbinsy: 25,
  }];
}

function generateParallelCoordinates() {
  const n = 100;
  return [{
    type: "parcoords" as const,
    line: {
      color: Array.from({ length: n }, () => Math.random() * 100),
      colorscale: "Viridis",
    },
    dimensions: [
      { label: "Revenue", values: Array.from({ length: n }, () => Math.random() * 500000) },
      { label: "Score", values: Array.from({ length: n }, () => Math.random() * 100) },
      { label: "Age", values: Array.from({ length: n }, () => 18 + Math.random() * 60) },
      { label: "Sessions", values: Array.from({ length: n }, () => Math.random() * 200) },
      { label: "Conv %", values: Array.from({ length: n }, () => Math.random() * 30) },
    ],
  }];
}

function generateScatterMatrix() {
  const n = 80;
  const a = Array.from({ length: n }, () => Math.random() * 100);
  const b = a.map((v) => v * 0.7 + Math.random() * 30);
  const c = a.map((v) => 100 - v * 0.5 + Math.random() * 20);
  return [{
    type: "splom" as const,
    dimensions: [
      { label: "Revenue", values: a },
      { label: "Score", values: b },
      { label: "Growth", values: c },
    ],
    marker: { color: a, colorscale: "Portland", size: 4, opacity: 0.6 },
  }];
}

export default function DistributionPage() {
  const [variable, setVariable] = useState(variables[0]);

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Distribution Analysis</h1>
          <p className="text-sm text-white/40 mt-1">Explore data distributions and density patterns</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-white/40">Variable:</span>
          <Select value={variable} onValueChange={(v) => v && setVariable(v)}>
            <SelectTrigger className="w-48 bg-white/[0.04] border-white/[0.08] text-white/70 rounded-xl h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-zinc-900 border-white/10">
              {variables.map((v) => (
                <SelectItem key={v} value={v} className="text-white/60 focus:text-white focus:bg-white/[0.06]">
                  {v}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <ChartWidget title="Histogram" subtitle={`Distribution of ${variable}`} data={generateHistogram()} filters={["10 bins", "25 bins", "50 bins"]} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <ChartWidget title="Violin Plot" subtitle="Quarterly distribution comparison" data={generateViolin()} layout={{ showlegend: false }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <ChartWidget title="ECDF" subtitle="Empirical cumulative distribution" data={generateECDF()} layout={{ showlegend: false }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <ChartWidget title="Density Heatmap" subtitle="2D density estimation" data={generateDensityHeatmap()} layout={{ showlegend: false }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="lg:col-span-2">
          <ChartWidget title="Parallel Coordinates" subtitle="Multi-variable relationships" data={generateParallelCoordinates()} layout={{ showlegend: false }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2">
          <ChartWidget title="Scatter Matrix" subtitle="Pairwise feature scatter plots" data={generateScatterMatrix()} layout={{ showlegend: false }} />
        </motion.div>
      </div>
    </div>
  );
}
