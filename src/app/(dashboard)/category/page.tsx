"use client";

import { motion } from "framer-motion";
import ChartWidget from "@/components/widgets/chart-widget";

const categories = ["Enterprise", "Mid-Market", "SMB", "Startup", "Consumer"];
const colors = ["#a855f7", "#8b5cf6", "#6366f1", "#ec4899", "#06b6d4"];

function generatePieData() {
  return [{
    type: "pie" as const,
    labels: categories,
    values: categories.map(() => Math.round(Math.random() * 100 + 20)),
    hole: 0.45,
    marker: { colors },
    textfont: { color: "rgba(255,255,255,0.8)", size: 11 },
  }];
}

function generateBarData() {
  return categories.map((cat, i) => ({
    type: "bar" as const,
    name: cat,
    x: ["Revenue", "Users", "Growth", "Churn", "NPS"],
    y: Array.from({ length: 5 }, () => Math.round(Math.random() * 100)),
    marker: { color: colors[i] },
  }));
}

function generateSunburst() {
  return [{
    type: "sunburst" as const,
    labels: [
      "All", ...categories,
      "Enterprise-NA", "Enterprise-EU",
      "Mid-Market-NA", "Mid-Market-APAC",
      "SMB-NA", "SMB-EU",
      "Startup-NA", "Startup-APAC",
      "Consumer-NA", "Consumer-EU",
    ],
    parents: [
      "", "All", "All", "All", "All", "All",
      "Enterprise", "Enterprise",
      "Mid-Market", "Mid-Market",
      "SMB", "SMB",
      "Startup", "Startup",
      "Consumer", "Consumer",
    ],
    values: [0, 30, 25, 20, 15, 10, 18, 12, 14, 11, 12, 8, 9, 6, 6, 4],
    marker: {
      colors: ["transparent", ...colors, ...colors.flatMap((c) => [c, c])],
    },
    branchvalues: "total" as const,
  }];
}

function generateTreemap() {
  return [{
    type: "treemap" as const,
    labels: [
      "All", ...categories,
      "E-Revenue", "E-Users",
      "M-Revenue", "M-Users",
      "S-Revenue", "S-Users",
      "St-Revenue", "St-Users",
      "C-Revenue", "C-Users",
    ],
    parents: [
      "", "All", "All", "All", "All", "All",
      "Enterprise", "Enterprise",
      "Mid-Market", "Mid-Market",
      "SMB", "SMB",
      "Startup", "Startup",
      "Consumer", "Consumer",
    ],
    values: [0, 0, 0, 0, 0, 0, 45, 30, 35, 25, 28, 20, 18, 15, 12, 10],
    marker: {
      colors: ["transparent", ...colors, ...colors.flatMap((c) => [c, c])],
    },
    textfont: { color: "white", size: 11 },
  }];
}

function generateFunnel() {
  return [{
    type: "funnel" as const,
    y: ["Prospects", "Qualified", "Negotiation", "Closed Won", "Renewed"],
    x: [500, 350, 200, 120, 90],
    marker: { color: colors },
    textfont: { color: "white" },
  }];
}

function generateStackedArea() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return categories.map((cat, i) => ({
    type: "scatter" as const,
    mode: "lines" as const,
    name: cat,
    x: months,
    y: months.map(() => Math.round(Math.random() * 50 + 10)),
    stackgroup: "one",
    fillcolor: colors[i] + "33",
    line: { color: colors[i] },
  }));
}

export default function CategoryPage() {
  return (
    <div className="p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-white">Category Analysis</h1>
        <p className="text-sm text-white/40 mt-1">Segment breakdown and categorical insights</p>
      </motion.div>

      {/* Summary badges */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat, i) => (
          <motion.span
            key={cat}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="px-3 py-1.5 rounded-xl text-xs font-medium border"
            style={{ borderColor: colors[i] + "40", color: colors[i], backgroundColor: colors[i] + "15" }}
          >
            {cat}
          </motion.span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <ChartWidget title="Category Distribution" subtitle="Revenue share by segment" data={generatePieData()} layout={{ showlegend: true }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <ChartWidget title="Category Comparison" subtitle="Grouped bar chart" data={generateBarData()} layout={{ barmode: "group" }} filters={["Revenue", "Users", "All"]} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <ChartWidget title="Hierarchy View" subtitle="Sunburst chart" data={generateSunburst()} layout={{ showlegend: false }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <ChartWidget title="Treemap" subtitle="Proportional area chart" data={generateTreemap()} layout={{ showlegend: false }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <ChartWidget title="Conversion Funnel" subtitle="Sales pipeline by stage" data={generateFunnel()} layout={{ showlegend: false }} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <ChartWidget title="Category Trends" subtitle="Stacked area over time" data={generateStackedArea()} />
        </motion.div>
      </div>
    </div>
  );
}
