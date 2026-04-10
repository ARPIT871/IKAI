"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderKanban,
  Users,
  Calendar,
  DollarSign,
  CheckCircle2,
  Circle,
  Clock,
  FileText,
  MessageSquare,
  Paperclip,
  ChevronDown,
  ChevronUp,
  Plus,
  Edit3,
  Tag,
  Target,
  MoreVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

interface Project {
  id: string;
  name: string;
  client: string;
  status: "active" | "planning" | "completed" | "on-hold";
  progress: number;
  budget: string;
  spent: string;
  deadline: string;
  team: { initials: string; color: string }[];
  features: { name: string; done: boolean }[];
  notes: string;
  attachments: number;
  comments: number;
}

const projects: Project[] = [
  {
    id: "p1",
    name: "Q4 Revenue Dashboard",
    client: "Acme Corp",
    status: "active",
    progress: 72,
    budget: "$45,000",
    spent: "$32,400",
    deadline: "Mar 30, 2026",
    team: [
      { initials: "JD", color: "from-purple-600 to-violet-600" },
      { initials: "SK", color: "from-blue-600 to-cyan-600" },
      { initials: "MR", color: "from-emerald-600 to-teal-600" },
    ],
    features: [
      { name: "KPI tracking module", done: true },
      { name: "Custom filters", done: true },
      { name: "Export to PDF", done: false },
      { name: "Real-time updates", done: false },
      { name: "Mobile responsive", done: true },
    ],
    notes: "Client wants emphasis on real-time data refresh. API integration pending review.",
    attachments: 5,
    comments: 12,
  },
  {
    id: "p2",
    name: "User Segmentation Engine",
    client: "TechFlow Inc",
    status: "planning",
    progress: 25,
    budget: "$28,000",
    spent: "$7,000",
    deadline: "Apr 15, 2026",
    team: [
      { initials: "AL", color: "from-pink-600 to-rose-600" },
      { initials: "NP", color: "from-amber-600 to-orange-600" },
    ],
    features: [
      { name: "Clustering algorithm", done: true },
      { name: "Visualization layer", done: false },
      { name: "API endpoints", done: false },
      { name: "Documentation", done: false },
    ],
    notes: "Using K-means with custom distance metrics. Need to finalize feature selection approach.",
    attachments: 3,
    comments: 7,
  },
  {
    id: "p3",
    name: "Predictive Analytics Pipeline",
    client: "DataBridge",
    status: "completed",
    progress: 100,
    budget: "$62,000",
    spent: "$58,200",
    deadline: "Feb 28, 2026",
    team: [
      { initials: "JD", color: "from-purple-600 to-violet-600" },
      { initials: "MR", color: "from-emerald-600 to-teal-600" },
      { initials: "SK", color: "from-blue-600 to-cyan-600" },
      { initials: "AL", color: "from-pink-600 to-rose-600" },
    ],
    features: [
      { name: "Data ingestion", done: true },
      { name: "Model training", done: true },
      { name: "Inference API", done: true },
      { name: "Monitoring dashboard", done: true },
    ],
    notes: "Delivered ahead of schedule. Client pleased with accuracy benchmarks.",
    attachments: 12,
    comments: 28,
  },
];

const statusConfig = {
  active: { label: "Active", color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" },
  planning: { label: "Planning", color: "bg-blue-500/15 text-blue-400 border-blue-500/20" },
  completed: { label: "Completed", color: "bg-purple-500/15 text-purple-400 border-purple-500/20" },
  "on-hold": { label: "On Hold", color: "bg-amber-500/15 text-amber-400 border-amber-500/20" },
};

function Section({ title, icon: Icon, children, defaultOpen = true }: { title: string; icon: typeof FileText; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="glass rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-white/40" />
          <span className="text-sm font-medium text-white/70">{title}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-white/30" /> : <ChevronDown className="w-4 h-4 text-white/30" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 border-t border-white/[0.04]">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectStudioPage() {
  const [selectedProject, setSelectedProject] = useState<Project>(projects[0]);
  const [newNote, setNewNote] = useState("");

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-white">Project Studio</h1>
        <p className="text-sm text-white/40 mt-1">Manage projects, teams, and deliverables</p>
      </motion.div>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Project list */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-80 shrink-0 space-y-2"
        >
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`w-full text-left glass rounded-xl p-4 transition-all ${
                selectedProject.id === project.id
                  ? "border-purple-500/30 bg-purple-500/[0.06]"
                  : "glass-hover"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-sm font-semibold text-white/80">{project.name}</h3>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${statusConfig[project.status].color}`}>
                  {statusConfig[project.status].label}
                </span>
              </div>
              <p className="text-xs text-white/30 mb-2">{project.client}</p>
              <Progress value={project.progress} className="h-1 bg-white/[0.06]" />
              <p className="text-[10px] text-white/20 mt-1">{project.progress}% complete</p>
            </button>
          ))}
          <Button variant="outline" className="w-full rounded-xl border-dashed border-white/[0.08] text-white/40 hover:text-white/60 hover:bg-white/[0.04]">
            <Plus className="w-4 h-4 mr-2" /> New Project
          </Button>
        </motion.div>

        {/* Project detail */}
        <motion.div
          key={selectedProject.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 space-y-4"
        >
          {/* Overview header */}
          <div className="glass rounded-xl p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedProject.name}</h2>
                <p className="text-sm text-white/40 mt-1">{selectedProject.client}</p>
              </div>
              <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${statusConfig[selectedProject.status].color}`}>
                {statusConfig[selectedProject.status].label}
              </span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Progress value={selectedProject.progress} className="h-2 flex-1 bg-white/[0.06]" />
              <span className="text-sm font-medium text-white/60">{selectedProject.progress}%</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-white/30 mb-1">Budget</p>
                <p className="text-sm font-semibold text-white/80">{selectedProject.budget}</p>
              </div>
              <div>
                <p className="text-xs text-white/30 mb-1">Spent</p>
                <p className="text-sm font-semibold text-white/80">{selectedProject.spent}</p>
              </div>
              <div>
                <p className="text-xs text-white/30 mb-1">Deadline</p>
                <p className="text-sm font-semibold text-white/80">{selectedProject.deadline}</p>
              </div>
              <div>
                <p className="text-xs text-white/30 mb-1">Team</p>
                <div className="flex -space-x-2">
                  {selectedProject.team.map((member) => (
                    <Avatar key={member.initials} className="w-7 h-7 border-2 border-[oklch(0.14_0.02_285)]">
                      <AvatarFallback className={`bg-gradient-to-br ${member.color} text-[10px] text-white`}>
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Feature checklist */}
          <Section title="Feature Checklist" icon={Target}>
            <div className="space-y-2 mt-3">
              {selectedProject.features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 py-1.5">
                  {f.done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-white/20 shrink-0" />
                  )}
                  <span className={`text-sm ${f.done ? "text-white/40 line-through" : "text-white/70"}`}>
                    {f.name}
                  </span>
                </div>
              ))}
              <button className="flex items-center gap-2 text-xs text-purple-400 hover:text-purple-300 mt-2">
                <Plus className="w-3 h-3" /> Add feature
              </button>
            </div>
          </Section>

          {/* Timeline */}
          <Section title="Timeline" icon={Calendar}>
            <div className="mt-3 space-y-3">
              {[
                { date: "Week 1-2", task: "Requirements & Design", done: true },
                { date: "Week 3-4", task: "Core Development", done: true },
                { date: "Week 5-6", task: "Integration & Testing", done: selectedProject.progress > 60 },
                { date: "Week 7-8", task: "UAT & Deployment", done: selectedProject.progress === 100 },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${item.done ? "bg-emerald-400" : "bg-white/20"}`} />
                  <span className="text-xs text-white/30 w-20 shrink-0">{item.date}</span>
                  <span className={`text-sm ${item.done ? "text-white/50" : "text-white/70"}`}>{item.task}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Notes */}
          <Section title="Notes" icon={FileText}>
            <div className="mt-3">
              <p className="text-sm text-white/50 mb-3">{selectedProject.notes}</p>
              <div className="flex gap-2">
                <Input
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add a note..."
                  className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/20 rounded-xl text-sm"
                />
                <Button variant="outline" className="rounded-xl border-white/[0.08] text-white/50 hover:text-white/70 shrink-0">
                  <Edit3 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </Section>

          {/* Activity summary */}
          <Section title="Activity" icon={MessageSquare} defaultOpen={false}>
            <div className="mt-3 space-y-3">
              {[
                { action: "Updated feature checklist", user: "JD", time: "2 hours ago" },
                { action: "Added attachment: wireframes.pdf", user: "SK", time: "5 hours ago" },
                { action: "Changed status to Active", user: "MR", time: "1 day ago" },
                { action: "Created project", user: "JD", time: "1 week ago" },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-3 text-sm">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="bg-white/[0.06] text-[9px] text-white/40">{activity.user}</AvatarFallback>
                  </Avatar>
                  <span className="text-white/50">{activity.action}</span>
                  <span className="text-xs text-white/20 ml-auto shrink-0">{activity.time}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Bottom stats */}
          <div className="flex gap-3">
            <div className="glass rounded-xl px-4 py-3 flex items-center gap-2">
              <Paperclip className="w-4 h-4 text-white/30" />
              <span className="text-sm text-white/50">{selectedProject.attachments} files</span>
            </div>
            <div className="glass rounded-xl px-4 py-3 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-white/30" />
              <span className="text-sm text-white/50">{selectedProject.comments} comments</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
