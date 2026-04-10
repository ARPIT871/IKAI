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

const features = ["Revenue", "Score", "Age", "Sessions", "Conversion", "LTV", "Retention"];

function generateCorrelationMatrix() {
  const size = 7;
  const z = Array.from({ length: size }, (_, i) =>
    Array.from({ length: size }, (_, j) => {
      if (i === j) return 1;
      const v = Math.random() * 2 - 1;
      return Math.round(v * 100) / 100;
    })
  );
  // Make symmetric
  for (let i = 0; i < size; i++) {
    for (let j = i + 1; j < size; j++) {
      z[j][i] = z[i][j];
    }
  }
  return [{
    type: "heatmap" as const,
    z,
    x: features,
    y: features,
    colorscale: [
      [0, "rgba(59,130,246,0.8)"],
      [0.5, "rgba(30,30,30,0.8)"],
      [1, "rgba(168,85,247,0.8)"],
    ],
    zmin: -1,
    zmax: 1,
    text: z.map((row) => row.map((v) => v.toFixed(2))),
    texttemplate: "%{text}",
    textfont: { color: "rgba(255,255,255,0.6)", size: 10 },
  }];
}

function generateScatter(xLabel: string, yLabel: string) {
  const n = 200;
  const correlation = Math.random() * 0.6 + 0.2;
  const x = Array.from({ length: n }, () => Math.random() * 100);
  const y = x.map((v) => v * correlation + (Math.random() - 0.5) * 60 + 20);
  return [
    {
      type: "scatter" as const,
      mode: "markers" as const,
      x,
      y,
      marker: {
        color: "rgba(168,85,247,0.5)",
        size: 5,
        line: { color: "rgba(168,85,247,0.8)", width: 1 },
      },
    },
  ];
}

function generate3DScatter() {
  const n = 150;
  return [{
    type: "scatter3d" as const,
    mode: "markers" as const,
    x: Array.from({ length: n }, () => Math.random() * 100),
    y: Array.from({ length: n }, () => Math.random() * 100),
    z: Array.from({ length: n }, () => Math.random() * 100),
    marker: {
      size: 3,
      color: Array.from({ length: n }, () => Math.random() * 100),
      colorscale: "Portland",
      opacity: 0.8,
    },
  }];
}

function generateRadar() {
  const cats = ["Revenue", "Score", "Age", "Sessions", "Conv", "LTV"];
  return [
    {
      type: "scatterpolar" as const,
      r: cats.map(() => 40 + Math.random() * 60),
      theta: cats,
      fill: "toself" as const,
      name: "Cluster A",
      fillcolor: "rgba(168,85,247,0.1)",
      line: { color: "rgba(168,85,247,0.7)" },
    },
    {
      type: "scatterpolar" as const,
      r: cats.map(() => 30 + Math.random() * 50),
      theta: cats,
      fill: "toself" as const,
      name: "Cluster B",
      fillcolor: "rgba(59,130,246,0.1)",
      line: { color: "rgba(59,130,246,0.7)" },
    },
  ];
}

export default function CorrelationsPage() {
  const [xAxis, setXAxis] = useState(features[0]);
  const [yAxis, setYAxis] = useState(features[1]);

  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Correlations</h1>
          <p className="text-sm text-white/40 mt-1">Explore relationships between features</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">X:</span>
            <Select value={xAxis} onValueChange={(v) => v && setXAxis(v)}>
              <SelectTrigger className="w-36 bg-white/[0.04] border-white/[0.08] text-white/70 rounded-xl h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-white/10">
                {features.map((f) => (
                  <SelectItem key={f} value={f} className="text-white/60 focus:text-white focus:bg-white/[0.06]">{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">Y:</span>
            <Select value={yAxis} onValueChange={(v) => v && setYAxis(v)}>
              <SelectTrigger className="w-36 bg-white/[0.04] border-white/[0.08] text-white/70 rounded-xl h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-white/10">
                {features.map((f) => (
                  <SelectItem key={f} value={f} className="text-white/60 focus:text-white focus:bg-white/[0.06]">{f}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="lg:col-span-2">
          <ChartWidget
            title="Correlation Matrix"
            subtitle="Pearson correlation coefficients"
            data={generateCorrelationMatrix()}
            layout={{ showlegend: false, yaxis: { autorange: "reversed" as const } }}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <ChartWidget
            title={`${xAxis} vs ${yAxis}`}
            subtitle="Scatter plot with trend"
            data={generateScatter(xAxis, yAxis)}
            layout={{ showlegend: false, xaxis: { title: xAxis }, yaxis: { title: yAxis } }}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <ChartWidget
            title="Cluster Comparison"
            subtitle="Radar chart of feature profiles"
            data={generateRadar()}
            layout={{
              polar: {
                bgcolor: "transparent",
                radialaxis: { visible: true, range: [0, 100], gridcolor: "rgba(255,255,255,0.06)" },
                angularaxis: { gridcolor: "rgba(255,255,255,0.06)" },
              },
            }}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
          <ChartWidget
            title="3D Feature Space"
            subtitle="Three-dimensional scatter"
            data={generate3DScatter()}
            layout={{
              scene: {
                xaxis: { gridcolor: "rgba(255,255,255,0.06)", title: "X" },
                yaxis: { gridcolor: "rgba(255,255,255,0.06)", title: "Y" },
                zaxis: { gridcolor: "rgba(255,255,255,0.06)", title: "Z" },
                bgcolor: "transparent",
              },
              showlegend: false,
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
