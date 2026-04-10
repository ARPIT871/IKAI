"use client";

import { motion } from "framer-motion";
import {
  Database,
  Columns3,
  ShieldCheck,
  HardDrive,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
} from "lucide-react";
import ChartWidget from "@/components/widgets/chart-widget";

const kpiCards = [
  {
    title: "Total Records",
    value: "1,247,832",
    change: "+12.5%",
    trend: "up" as const,
    icon: Database,
    color: "from-purple-600 to-violet-600",
    sparkline: [30, 45, 35, 60, 50, 70, 65, 80, 75, 90],
  },
  {
    title: "Total Features",
    value: "142",
    change: "+8",
    trend: "up" as const,
    icon: Columns3,
    color: "from-blue-600 to-cyan-600",
    sparkline: [20, 25, 30, 28, 35, 40, 38, 45, 42, 50],
  },
  {
    title: "Data Quality",
    value: "94.7%",
    change: "+2.3%",
    trend: "up" as const,
    icon: ShieldCheck,
    color: "from-emerald-600 to-teal-600",
    sparkline: [85, 87, 86, 89, 90, 91, 92, 93, 94, 95],
  },
  {
    title: "Memory Usage",
    value: "2.4 GB",
    change: "-5.1%",
    trend: "down" as const,
    icon: HardDrive,
    color: "from-amber-600 to-orange-600",
    sparkline: [60, 55, 58, 52, 50, 48, 46, 44, 42, 40],
  },
];

// Sample data generators
function generateHistogramData() {
  const x = Array.from({ length: 200 }, () => Math.random() * 100);
  return [{ type: "histogram" as const, x, marker: { color: "rgba(168,85,247,0.6)" }, nbinsx: 30 }];
}

function generateBoxplotData() {
  const groups = ["Revenue", "Costs", "Profit", "Growth", "Margin"];
  return groups.map((name) => ({
    type: "box" as const,
    name,
    y: Array.from({ length: 50 }, () => Math.random() * 100 + Math.random() * 50),
  }));
}

function generateScatterData() {
  const n = 150;
  return [{
    type: "scatter" as const,
    mode: "markers" as const,
    x: Array.from({ length: n }, () => Math.random() * 100),
    y: Array.from({ length: n }, () => Math.random() * 100),
    marker: {
      color: Array.from({ length: n }, () => Math.random() * 100),
      colorscale: "Viridis",
      size: Array.from({ length: n }, () => 5 + Math.random() * 10),
      opacity: 0.7,
    },
  }];
}

function generateHeatmapData() {
  const size = 12;
  const z = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => Math.random() * 100)
  );
  return [{
    type: "heatmap" as const,
    z,
    colorscale: [
      [0, "rgba(30,0,60,0.8)"],
      [0.5, "rgba(128,0,200,0.8)"],
      [1, "rgba(200,100,255,0.9)"],
    ],
  }];
}

function generateRadarData() {
  const categories = ["Accuracy", "Speed", "Reliability", "Scalability", "Coverage", "Freshness"];
  return [{
    type: "scatterpolar" as const,
    r: categories.map(() => 40 + Math.random() * 60),
    theta: categories,
    fill: "toself" as const,
    fillcolor: "rgba(168,85,247,0.15)",
    line: { color: "rgba(168,85,247,0.8)" },
  }];
}

function generate3DData() {
  const n = 100;
  return [{
    type: "scatter3d" as const,
    mode: "markers" as const,
    x: Array.from({ length: n }, () => Math.random() * 50),
    y: Array.from({ length: n }, () => Math.random() * 50),
    z: Array.from({ length: n }, () => Math.random() * 50),
    marker: {
      size: 3,
      color: Array.from({ length: n }, () => Math.random() * 100),
      colorscale: "Portland",
      opacity: 0.8,
    },
  }];
}

export default function DashboardPage() {
  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-white/40 mt-1">KPI overview and analytics</p>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, i) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-5 glass-hover group cursor-pointer relative overflow-hidden"
          >
            {/* Subtle gradient accent */}
            <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${kpi.color} opacity-5 rounded-bl-full`} />

            <div className="flex items-start justify-between mb-3 relative">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <kpi.icon className="w-5 h-5 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                kpi.trend === "up" ? "text-emerald-400" : "text-red-400"
              }`}>
                {kpi.trend === "up" ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {kpi.change}
              </div>
            </div>

            <p className="text-2xl font-bold text-white mb-0.5 relative">{kpi.value}</p>
            <p className="text-xs text-white/40 relative">{kpi.title}</p>

            {/* Mini sparkline */}
            <div className="mt-3 flex items-end gap-[2px] h-6 relative">
              {kpi.sparkline.map((v, j) => (
                <div
                  key={j}
                  className={`flex-1 rounded-sm bg-gradient-to-t ${kpi.color} opacity-30 group-hover:opacity-50 transition-opacity`}
                  style={{ height: `${(v / 100) * 100}%` }}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <ChartWidget
            title="Value Distribution"
            subtitle="Histogram of feature values"
            data={generateHistogramData()}
            filters={["All Features", "Numeric", "Categorical"]}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <ChartWidget
            title="Feature Statistics"
            subtitle="Box plot comparison"
            data={generateBoxplotData()}
            layout={{ showlegend: false }}
            filters={["Revenue", "Performance"]}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <ChartWidget
            title="Feature Correlations"
            subtitle="Scatter plot with color encoding"
            data={generateScatterData()}
            layout={{ showlegend: false }}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <ChartWidget
            title="Correlation Matrix"
            subtitle="Feature relationships heatmap"
            data={generateHeatmapData()}
            layout={{ showlegend: false }}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <ChartWidget
            title="Data Quality Radar"
            subtitle="Multi-axis quality metrics"
            data={generateRadarData()}
            layout={{
              polar: {
                bgcolor: "transparent",
                radialaxis: { visible: true, range: [0, 100], gridcolor: "rgba(255,255,255,0.06)" },
                angularaxis: { gridcolor: "rgba(255,255,255,0.06)" },
              },
              showlegend: false,
            }}
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          <ChartWidget
            title="3D Feature Space"
            subtitle="Multi-dimensional data exploration"
            data={generate3DData()}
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
