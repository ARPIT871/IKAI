"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  BarChart3,
  Activity,
  Calculator,
  Sigma,
  Target,
} from "lucide-react";
import ChartWidget from "@/components/widgets/chart-widget";

const statCards = [
  { label: "Mean", value: "47.3", icon: Calculator, color: "text-purple-400" },
  { label: "Median", value: "45.8", icon: Target, color: "text-blue-400" },
  { label: "Std Dev", value: "12.6", icon: Sigma, color: "text-emerald-400" },
  { label: "Skewness", value: "0.34", icon: Activity, color: "text-amber-400" },
  { label: "Kurtosis", value: "2.87", icon: BarChart3, color: "text-pink-400" },
  { label: "Range", value: "89.2", icon: TrendingUp, color: "text-cyan-400" },
];

function generateNormalDist() {
  const x = Array.from({ length: 1000 }, () => {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v) * 15 + 50;
  });
  return [{ type: "histogram" as const, x, marker: { color: "rgba(168,85,247,0.5)" }, nbinsx: 40 }];
}

function generateQQ() {
  const n = 100;
  const theoretical = Array.from({ length: n }, (_, i) => -3 + (6 * i) / n);
  const observed = theoretical.map((t) => t + (Math.random() - 0.5) * 0.8);
  return [
    { type: "scatter" as const, mode: "markers" as const, x: theoretical, y: observed, marker: { color: "rgba(168,85,247,0.7)", size: 5 } },
    { type: "scatter" as const, mode: "lines" as const, x: [-3, 3], y: [-3, 3], line: { color: "rgba(255,255,255,0.2)", dash: "dash" as const } },
  ];
}

function generateDescriptiveTable() {
  const features = ["revenue", "score", "age", "sessions", "conversion"];
  return features.map((f) => ({
    type: "bar" as const,
    name: f,
    x: ["Mean", "Median", "Std", "Min", "Max"],
    y: [Math.random() * 100, Math.random() * 100, Math.random() * 30, Math.random() * 10, Math.random() * 200],
  }));
}

function generateTimeSeries() {
  const dates = Array.from({ length: 90 }, (_, i) => {
    const d = new Date(2025, 0, 1);
    d.setDate(d.getDate() + i);
    return d.toISOString().split("T")[0];
  });
  let val = 50;
  const values = dates.map(() => {
    val += (Math.random() - 0.48) * 5;
    return val;
  });
  return [{
    type: "scatter" as const,
    mode: "lines" as const,
    x: dates,
    y: values,
    line: { color: "rgba(168,85,247,0.8)", width: 2 },
    fill: "tozeroy" as const,
    fillcolor: "rgba(168,85,247,0.08)",
  }];
}

export default function StatisticsPage() {
  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Statistics</h1>
        <p className="text-sm text-white/40 mt-1">Descriptive statistics and distribution analysis</p>
      </motion.div>

      {/* Stat summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {statCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass rounded-xl p-4 glass-hover text-center"
          >
            <s.icon className={`w-5 h-5 mx-auto mb-2 ${s.color}`} />
            <p className="text-lg font-bold text-white">{s.value}</p>
            <p className="text-[11px] text-white/30 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <ChartWidget
            title="Distribution"
            subtitle="Normal distribution fit"
            data={generateNormalDist()}
            filters={["All", "Revenue", "Score"]}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <ChartWidget
            title="Q-Q Plot"
            subtitle="Quantile-quantile normality check"
            data={generateQQ()}
            layout={{ showlegend: false }}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <ChartWidget
            title="Descriptive Statistics"
            subtitle="Feature comparison"
            data={generateDescriptiveTable()}
            layout={{ barmode: "group" }}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <ChartWidget
            title="Time Series"
            subtitle="Trend over 90 days"
            data={generateTimeSeries()}
            filters={["1W", "1M", "3M", "6M", "1Y"]}
          />
        </motion.div>
      </div>
    </div>
  );
}
