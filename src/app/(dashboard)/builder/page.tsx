"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import {
  Plus,
  GripVertical,
  Settings,
  Trash2,
  Copy,
  Maximize2,
  X,
  BarChart3,
  PieChart,
  Activity,
  ScatterChart,
  Grid3x3,
  LayoutGrid,
  Save,
  Star,
  Clock,
  Share2,
  Columns2,
  Columns3,
  Square,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PlotlyChart from "@/components/charts/plotly-chart";

/* eslint-disable @typescript-eslint/no-explicit-any */

interface Widget {
  id: string;
  title: string;
  type: string;
  icon: typeof BarChart3;
  data: any[];
  layout?: Record<string, any>;
  colSpan: 1 | 2;
}

const widgetTemplates = [
  { type: "histogram", label: "Histogram", icon: BarChart3, color: "text-purple-400" },
  { type: "pie", label: "Pie Chart", icon: PieChart, color: "text-pink-400" },
  { type: "line", label: "Line Chart", icon: Activity, color: "text-blue-400" },
  { type: "scatter", label: "Scatter Plot", icon: ScatterChart, color: "text-emerald-400" },
  { type: "heatmap", label: "Heatmap", icon: Grid3x3, color: "text-amber-400" },
  { type: "bar", label: "Bar Chart", icon: BarChart3, color: "text-cyan-400" },
];

function generateWidgetData(type: string): { data: any[]; layout?: Record<string, any> } {
  switch (type) {
    case "histogram":
      return { data: [{ type: "histogram", x: Array.from({ length: 200 }, () => Math.random() * 100), marker: { color: "rgba(168,85,247,0.5)" }, nbinsx: 25 }] };
    case "pie":
      return {
        data: [{ type: "pie", labels: ["A", "B", "C", "D", "E"], values: [30, 25, 20, 15, 10], hole: 0.4, marker: { colors: ["#a855f7", "#8b5cf6", "#6366f1", "#ec4899", "#06b6d4"] } }],
        layout: { showlegend: true },
      };
    case "line": {
      const x = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);
      let v = 50;
      return {
        data: [{ type: "scatter", mode: "lines", x, y: x.map(() => { v += (Math.random() - 0.48) * 8; return v; }), line: { color: "rgba(168,85,247,0.8)", width: 2 }, fill: "tozeroy", fillcolor: "rgba(168,85,247,0.08)" }],
      };
    }
    case "scatter": {
      const n = 100;
      return {
        data: [{ type: "scatter", mode: "markers", x: Array.from({ length: n }, () => Math.random() * 100), y: Array.from({ length: n }, () => Math.random() * 100), marker: { color: "rgba(168,85,247,0.5)", size: 6 } }],
        layout: { showlegend: false },
      };
    }
    case "heatmap": {
      const size = 10;
      return {
        data: [{ type: "heatmap", z: Array.from({ length: size }, () => Array.from({ length: size }, () => Math.random() * 100)), colorscale: [[0, "rgba(30,0,60,0.8)"], [0.5, "rgba(128,0,200,0.8)"], [1, "rgba(200,100,255,0.9)"]] }],
        layout: { showlegend: false },
      };
    }
    case "bar":
      return {
        data: [{ type: "bar", x: ["Q1", "Q2", "Q3", "Q4"], y: [30, 45, 55, 40], marker: { color: ["#a855f7", "#8b5cf6", "#6366f1", "#ec4899"] } }],
        layout: { showlegend: false },
      };
    default:
      return { data: [] };
  }
}

const savedDashboards = [
  { name: "Revenue Overview", widgets: 6, updated: "2 hours ago", favorited: true },
  { name: "User Analytics", widgets: 4, updated: "1 day ago", favorited: false },
  { name: "Performance KPIs", widgets: 8, updated: "3 days ago", favorited: true },
];

export default function BuilderPage() {
  const [widgets, setWidgets] = useState<Widget[]>([
    { id: "w1", title: "Revenue Distribution", type: "histogram", icon: BarChart3, colSpan: 1, ...generateWidgetData("histogram") },
    { id: "w2", title: "Segment Breakdown", type: "pie", icon: PieChart, colSpan: 1, ...generateWidgetData("pie") },
    { id: "w3", title: "Daily Trend", type: "line", icon: Activity, colSpan: 2, ...generateWidgetData("line") },
  ]);
  const [columns, setColumns] = useState<1 | 2 | 3>(2);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [settingsWidget, setSettingsWidget] = useState<Widget | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const addWidget = (type: string) => {
    const template = widgetTemplates.find((t) => t.type === type)!;
    const newWidget: Widget = {
      id: `w${Date.now()}`,
      title: `New ${template.label}`,
      type,
      icon: template.icon,
      colSpan: 1,
      ...generateWidgetData(type),
    };
    setWidgets([...widgets, newWidget]);
    setAddDialogOpen(false);
  };

  const deleteWidget = (id: string) => {
    setWidgets(widgets.filter((w) => w.id !== id));
  };

  const duplicateWidget = (widget: Widget) => {
    const newWidget = { ...widget, id: `w${Date.now()}`, title: `${widget.title} (copy)` };
    setWidgets([...widgets, newWidget]);
  };

  const toggleColSpan = (id: string) => {
    setWidgets(widgets.map((w) => w.id === id ? { ...w, colSpan: w.colSpan === 1 ? 2 : 1 } : w));
  };

  const openSettings = (widget: Widget) => {
    setSettingsWidget(widget);
    setEditTitle(widget.title);
  };

  const saveSettings = () => {
    if (settingsWidget) {
      setWidgets(widgets.map((w) => w.id === settingsWidget.id ? { ...w, title: editTitle } : w));
      setSettingsWidget(null);
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Builder</h1>
          <p className="text-sm text-white/40 mt-1">Create custom dashboard layouts</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Layout toggles */}
          <div className="flex items-center gap-1 glass rounded-xl p-1">
            <button onClick={() => setColumns(1)} className={`p-2 rounded-lg transition-colors ${columns === 1 ? "bg-purple-500/20 text-purple-300" : "text-white/30 hover:text-white/50"}`}>
              <Square className="w-4 h-4" />
            </button>
            <button onClick={() => setColumns(2)} className={`p-2 rounded-lg transition-colors ${columns === 2 ? "bg-purple-500/20 text-purple-300" : "text-white/30 hover:text-white/50"}`}>
              <Columns2 className="w-4 h-4" />
            </button>
            <button onClick={() => setColumns(3)} className={`p-2 rounded-lg transition-colors ${columns === 3 ? "bg-purple-500/20 text-purple-300" : "text-white/30 hover:text-white/50"}`}>
              <Columns3 className="w-4 h-4" />
            </button>
          </div>

          <Button onClick={() => setAddDialogOpen(true)} className="rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white">
            <Plus className="w-4 h-4 mr-2" /> Add Widget
          </Button>
          <Button variant="outline" className="rounded-xl border-white/[0.08] bg-white/[0.04] text-white/60 hover:bg-white/[0.08]">
            <Save className="w-4 h-4 mr-2" /> Save
          </Button>
        </div>
      </motion.div>

      {/* Saved dashboards tabs */}
      <Tabs defaultValue="current" className="w-full">
        <TabsList className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-1">
          <TabsTrigger value="current" className="rounded-lg data-[state=active]:bg-purple-500/15 data-[state=active]:text-purple-300 text-white/40">
            Current
          </TabsTrigger>
          <TabsTrigger value="saved" className="rounded-lg data-[state=active]:bg-purple-500/15 data-[state=active]:text-purple-300 text-white/40">
            Saved
          </TabsTrigger>
          <TabsTrigger value="shared" className="rounded-lg data-[state=active]:bg-purple-500/15 data-[state=active]:text-purple-300 text-white/40">
            Shared
          </TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="mt-6">
          {/* Widget grid */}
          <div className={`grid gap-4 ${
            columns === 1 ? "grid-cols-1" :
            columns === 2 ? "grid-cols-1 lg:grid-cols-2" :
            "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}>
            <AnimatePresence>
              {widgets.map((widget) => (
                <motion.div
                  key={widget.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`glass rounded-2xl overflow-hidden group ${
                    widget.colSpan === 2 && columns > 1 ? (columns === 3 ? "md:col-span-2" : "lg:col-span-2") : ""
                  }`}
                >
                  {/* Widget header */}
                  <div className="flex items-center justify-between px-4 pt-3 pb-1">
                    <div className="flex items-center gap-2">
                      <GripVertical className="w-4 h-4 text-white/15 cursor-grab" />
                      <h3 className="text-sm font-medium text-white/70">{widget.title}</h3>
                    </div>
                    <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => toggleColSpan(widget.id)} className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors" title="Toggle size">
                        <Maximize2 className="w-3.5 h-3.5 text-white/30" />
                      </button>
                      <button onClick={() => openSettings(widget)} className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
                        <Settings className="w-3.5 h-3.5 text-white/30" />
                      </button>
                      <button onClick={() => duplicateWidget(widget)} className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
                        <Copy className="w-3.5 h-3.5 text-white/30" />
                      </button>
                      <button onClick={() => deleteWidget(widget.id)} className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-red-400/50" />
                      </button>
                    </div>
                  </div>

                  {/* Chart */}
                  <div className="px-2 pb-2" style={{ height: 260 }}>
                    <PlotlyChart data={widget.data} layout={widget.layout} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Add widget placeholder */}
            <motion.button
              onClick={() => setAddDialogOpen(true)}
              className="border-2 border-dashed border-white/[0.06] rounded-2xl flex flex-col items-center justify-center py-16 hover:border-white/[0.12] hover:bg-white/[0.02] transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center mb-3 group-hover:bg-white/[0.06] transition-colors">
                <Plus className="w-5 h-5 text-white/30 group-hover:text-white/50" />
              </div>
              <span className="text-sm text-white/30 group-hover:text-white/50">Add Widget</span>
            </motion.button>
          </div>
        </TabsContent>

        <TabsContent value="saved" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedDashboards.map((dash, i) => (
              <motion.div
                key={dash.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-5 glass-hover cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 flex items-center justify-center">
                    <LayoutGrid className="w-5 h-5 text-white" />
                  </div>
                  {dash.favorited && <Star className="w-4 h-4 text-amber-400 fill-amber-400" />}
                </div>
                <h3 className="text-sm font-semibold text-white/80">{dash.name}</h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-white/30">
                  <span>{dash.widgets} widgets</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{dash.updated}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="shared" className="mt-6">
          <div className="flex flex-col items-center py-16 text-center">
            <Share2 className="w-10 h-10 text-white/15 mb-3" />
            <p className="text-sm text-white/40">No shared dashboards yet</p>
            <p className="text-xs text-white/20 mt-1">Share your dashboards with team members</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add widget dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent className="bg-[oklch(0.14_0.02_285)] border-white/[0.08] max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">Add Widget</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
            {widgetTemplates.map((t) => (
              <button
                key={t.type}
                onClick={() => addWidget(t.type)}
                className="glass rounded-xl p-4 glass-hover text-center group"
              >
                <t.icon className={`w-6 h-6 mx-auto mb-2 ${t.color} group-hover:scale-110 transition-transform`} />
                <p className="text-sm text-white/70 font-medium">{t.label}</p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Widget settings dialog */}
      <Dialog open={!!settingsWidget} onOpenChange={() => setSettingsWidget(null)}>
        <DialogContent className="bg-[oklch(0.14_0.02_285)] border-white/[0.08] max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Widget Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label className="text-white/60 text-xs uppercase tracking-wider">Title</Label>
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="bg-white/[0.04] border-white/[0.08] text-white rounded-xl"
              />
            </div>
            <Button onClick={saveSettings} className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 text-white">
              Save Changes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
