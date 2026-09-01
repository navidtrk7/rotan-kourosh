"use client";

import { use, useState, useMemo, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  BackgroundVariant,
  Position,
  Handle,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Play,
  Pause,
  X,
  CircleDot,
  CheckCircle2,
  GitBranch as GitBranchIcon,
  AlertTriangle,
  Shield,
  Plus,
  Trash2,
  Check,
  Edit2,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import ViewToggle from "@/components/ui/ViewToggle";
import { RiskBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";
import type { WorkflowStep, StepType } from "@/types";

const stepTypeIcons: Record<string, React.ElementType> = {
  start: CircleDot,
  task: GitBranchIcon,
  decision: AlertTriangle,
  control: Shield,
  end: CheckCircle2,
};

const stepTypeColors: Record<string, string> = {
  start: "bg-green-50 dark:bg-green-950 border-green-300 dark:border-green-800",
  task: "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800",
  decision: "bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800",
  control: "bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800",
  end: "bg-emerald-50 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-800",
};

function StepNode({ data }: { data: { step: WorkflowStep; roleName: string; isActive: boolean } }) {
  const { step, roleName, isActive } = data;
  const Icon = stepTypeIcons[step.type] || GitBranchIcon;
  return (
    <div
      className={cn(
        "rounded-2xl border-2 p-3.5 min-w-[200px] max-w-[240px] transition-all duration-300 shadow-xs",
        stepTypeColors[step.type],
        step.isExceptionPath && "!border-red-400 !bg-red-50 dark:!bg-red-950",
        isActive && "ring-4 ring-brand-400 ring-opacity-60 scale-105 shadow-md"
      )}
    >
      <Handle type="target" position={Position.Top} className="!bg-brand-500 !w-2.5 !h-2.5" />
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-1.5">
          <Icon className={cn("w-3.5 h-3.5", step.isExceptionPath ? "text-red-500" : "text-surface-500")} />
          <span className="text-[10px] font-bold text-surface-400">مرحله {step.order + 1}</span>
        </div>
        {step.sla && (
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300 font-bold">
            {step.sla}
          </span>
        )}
      </div>
      <p className="text-xs font-bold text-surface-900 dark:text-surface-100 leading-snug">
        {step.title}
      </p>
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-surface-200/50 dark:border-surface-700/50 text-[10px]">
        <span className="text-surface-500 font-medium">{roleName}</span>
        {step.controlPoint && (
          <span className="text-purple-600 dark:text-purple-400 font-bold">نقطه کنترل</span>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-brand-500 !w-2.5 !h-2.5" />
    </div>
  );
}

const nodeTypes = { stepNode: StepNode };

type ViewType = "flow" | "swimlane" | "story";

export default function WorkflowDetailPage({ params }: { params: Promise<{ flowId: string }> }) {
  const { flowId } = use(params);
  const {
    workflows,
    roles,
    adminMode,
    addWorkflowStep,
    updateWorkflowStep,
    deleteWorkflowStep,
  } = useAppStore();

  const workflow = workflows.find((w) => w.id === flowId);
  const [activeView, setActiveView] = useState<ViewType>("flow");
  const [selectedStep, setSelectedStep] = useState<WorkflowStep | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);
  const playTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Edit Step state
  const [editTitle, setEditTitle] = useState("");
  const [editInput, setEditInput] = useState("");
  const [editOutput, setEditOutput] = useState("");
  const [editSla, setEditSla] = useState("");
  const [editControlPoint, setEditControlPoint] = useState("");

  // New Step Modal state
  const [newStepModal, setNewStepModal] = useState(false);
  const [newStepTitle, setNewStepTitle] = useState("");
  const [newStepOwner, setNewStepOwner] = useState(roles[0]?.id || "role-om");
  const [newStepInput, setNewStepInput] = useState("");
  const [newStepOutput, setNewStepOutput] = useState("");
  const [newStepType, setNewStepType] = useState<StepType>("task");
  const [newStepSla, setNewStepSla] = useState("");

  // Build flow diagram nodes and edges
  const { flowNodes, flowEdges } = useMemo(() => {
    if (!workflow) return { flowNodes: [], flowEdges: [] };
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    workflow.steps.forEach((step, i) => {
      const role = roles.find((r) => r.id === step.ownerRoleId);
      nodes.push({
        id: step.id,
        type: "stepNode",
        position: { x: (i % 3) * 270, y: Math.floor(i / 3) * 200 },
        data: { step, roleName: role?.title || "نامشخص", isActive: activeStepIndex === i },
      });

      step.nextStepIds.forEach((nextId) => {
        const isException = workflow.steps.find((s) => s.id === nextId)?.isExceptionPath;
        edges.push({
          id: `${step.id}-${nextId}`,
          source: step.id,
          target: nextId,
          type: "smoothstep",
          animated: true,
          style: {
            stroke: isException ? "#ef4444" : "var(--color-brand-500)",
            strokeWidth: 2.5,
            strokeDasharray: isException ? "5,5" : undefined,
          },
        });
      });
    });
    return { flowNodes: nodes, flowEdges: edges };
  }, [workflow, activeStepIndex, roles]);

  const [nodes, setNodes, onNodesChange] = useNodesState(flowNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(flowEdges);

  useEffect(() => {
    setNodes(flowNodes);
    setEdges(flowEdges);
  }, [flowNodes, flowEdges, setNodes, setEdges]);

  // Play animation loop
  useEffect(() => {
    if (!isPlaying || !workflow) return;
    if (activeStepIndex >= workflow.steps.length - 1) {
      setIsPlaying(false);
      setActiveStepIndex(-1);
      return;
    }
    playTimerRef.current = setTimeout(() => {
      setActiveStepIndex((prev) => prev + 1);
    }, 1300);
    return () => clearTimeout(playTimerRef.current);
  }, [isPlaying, activeStepIndex, workflow]);

  const startPlay = useCallback(() => {
    setActiveStepIndex(0);
    setIsPlaying(true);
  }, []);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      if (!workflow) return;
      const step = workflow.steps.find((s) => s.id === node.id);
      if (step) {
        setSelectedStep(step);
        setEditTitle(step.title);
        setEditInput(step.input);
        setEditOutput(step.output);
        setEditSla(step.sla || "");
        setEditControlPoint(step.controlPoint || "");
      }
    },
    [workflow]
  );

  const handleSaveStep = () => {
    if (!workflow || !selectedStep) return;
    updateWorkflowStep(workflow.id, selectedStep.id, {
      title: editTitle,
      input: editInput,
      output: editOutput,
      sla: editSla.trim() || undefined,
      controlPoint: editControlPoint.trim() || undefined,
    });
    setSelectedStep({
      ...selectedStep,
      title: editTitle,
      input: editInput,
      output: editOutput,
      sla: editSla.trim() || undefined,
      controlPoint: editControlPoint.trim() || undefined,
    });
  };

  const handleDeleteStep = (stepId: string) => {
    if (!workflow) return;
    if (confirm("آیا از حذف این مرحله اطمینان دارید؟")) {
      deleteWorkflowStep(workflow.id, stepId);
      if (selectedStep?.id === stepId) {
        setSelectedStep(null);
      }
    }
  };

  const handleAddStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workflow || !newStepTitle.trim()) return;

    const newStep: WorkflowStep = {
      id: `${workflow.id}-S${workflow.steps.length + 1}`,
      order: workflow.steps.length,
      title: newStepTitle,
      ownerRoleId: newStepOwner,
      input: newStepInput || "اطلاعات مرحله قبل",
      output: newStepOutput || "نتیجه اقدام",
      sla: newStepSla.trim() || undefined,
      type: newStepType,
      nextStepIds: [],
    };

    // Link previous last step to this new step
    if (workflow.steps.length > 0) {
      const prevStep = workflow.steps[workflow.steps.length - 1];
      if (!prevStep.nextStepIds.includes(newStep.id)) {
        updateWorkflowStep(workflow.id, prevStep.id, {
          nextStepIds: [...prevStep.nextStepIds, newStep.id],
        });
      }
    }

    addWorkflowStep(workflow.id, newStep);
    setNewStepTitle("");
    setNewStepModal(false);
  };

  if (!workflow) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-3">
        <h1 className="text-xl font-bold text-surface-900 dark:text-surface-100">
          ورکفلو یافت نشد
        </h1>
        <Link href="/workflows" className="text-brand-600 text-sm inline-block font-bold">
          بازگشت به کاتالوگ ورکفلوها
        </Link>
      </div>
    );
  }

  const owner = roles.find((r) => r.id === workflow.ownerRoleId);
  const swimlaneRoles = [...new Set(workflow.steps.map((s) => s.ownerRoleId))];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-surface-500 font-medium">
        <Link href="/workflows" className="hover:text-brand-600 transition-colors">
          ورکفلوها
        </Link>
        <ArrowRight className="w-3 h-3 rotate-180 text-surface-400" />
        <span className="text-surface-800 dark:text-surface-200 font-bold">{workflow.title}</span>
      </div>

      {/* Header Card */}
      <div className="bg-white dark:bg-surface-800 rounded-3xl border border-surface-200 dark:border-surface-700 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-mono font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-2 py-0.5 rounded-md">
                {workflow.id}
              </span>
              <RiskBadge risk={workflow.riskLevel} />
              <span className="text-xs font-bold text-surface-500">
                • {workflow.steps.length} مرحله اجرایی
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-black text-surface-900 dark:text-surface-100">
              {workflow.title}
            </h1>
            <p className="text-xs sm:text-sm text-surface-500 mt-1 max-w-3xl leading-relaxed">
              {workflow.purpose}
            </p>
          </div>
          <ViewToggle />
        </div>

        {/* Operational Meta Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-surface-50 dark:bg-surface-750/60 p-4 rounded-2xl text-xs border border-surface-200/60 dark:border-surface-700/60">
          <div>
            <span className="text-surface-400 block mb-0.5">پاسخگوی نهایی (A):</span>
            <span className="font-bold text-surface-800 dark:text-surface-200">{owner?.title}</span>
          </div>
          <div>
            <span className="text-surface-400 block mb-0.5">محرک آغاز (Trigger):</span>
            <span className="font-bold text-surface-800 dark:text-surface-200">{workflow.trigger}</span>
          </div>
          <div>
            <span className="text-surface-400 block mb-0.5">خروجی نهایی:</span>
            <span className="font-bold text-surface-800 dark:text-surface-200">{workflow.finalOutput}</span>
          </div>
          <div>
            <span className="text-surface-400 block mb-0.5">تناوب زمانی:</span>
            <span className="font-bold text-surface-800 dark:text-surface-200">{workflow.frequency || "روزانه"}</span>
          </div>
        </div>

        {/* As-Is / To-Be Problems & Improvements */}
        {(workflow.asIsProblems || workflow.toBeImprovements || workflow.controls) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            {workflow.asIsProblems && (
              <div className="bg-red-50/70 dark:bg-red-950/40 rounded-2xl p-4 border border-red-200 dark:border-red-900/50 space-y-2">
                <p className="text-xs font-bold text-red-700 dark:text-red-300">
                  چالش‌های وضعیت سنتی (As-Is):
                </p>
                <ul className="space-y-1">
                  {workflow.asIsProblems.map((p, i) => (
                    <li key={i} className="text-xs text-red-600 dark:text-red-300 flex items-start gap-1.5">
                      <span>•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {workflow.toBeImprovements && (
              <div className="bg-green-50/70 dark:bg-green-950/40 rounded-2xl p-4 border border-green-200 dark:border-green-900/50 space-y-2">
                <p className="text-xs font-bold text-green-700 dark:text-green-300">
                  استاندارد هدف و بهبودها (To-Be):
                </p>
                <ul className="space-y-1">
                  {workflow.toBeImprovements.map((p, i) => (
                    <li key={i} className="text-xs text-green-600 dark:text-green-300 flex items-start gap-1.5">
                      <span>•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {workflow.controls && (
              <div className="bg-purple-50/70 dark:bg-purple-950/40 rounded-2xl p-4 border border-purple-200 dark:border-purple-900/50 space-y-2">
                <p className="text-xs font-bold text-purple-700 dark:text-purple-300">
                  نقاط کنترل و انضباط داخلی:
                </p>
                <ul className="space-y-1">
                  {workflow.controls.map((c, i) => (
                    <li key={i} className="text-xs text-purple-600 dark:text-purple-300 flex items-start gap-1.5">
                      <span>•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* View Switcher & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-surface-800 p-2.5 rounded-2xl border border-surface-200 dark:border-surface-700 shadow-xs">
        <div className="flex gap-1 bg-surface-100 dark:bg-surface-700 p-1 rounded-xl">
          {(
            [
              { id: "flow" as const, label: "فلوچارت تعاملی" },
              { id: "swimlane" as const, label: "Swimlane وظایف" },
              { id: "story" as const, label: "نمای داستانی (Story)" },
            ] as const
          ).map((v) => (
            <button
              key={v.id}
              onClick={() => setActiveView(v.id)}
              className={cn(
                "px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all",
                activeView === v.id
                  ? "bg-white dark:bg-surface-800 text-brand-600 dark:text-brand-400 shadow-xs"
                  : "text-surface-500 hover:text-surface-800"
              )}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {adminMode && (
            <button
              onClick={() => setNewStepModal(true)}
              className="flex items-center gap-1 text-xs bg-brand-600 text-white font-bold px-3 py-1.5 rounded-xl hover:bg-brand-700 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>افزودن مرحله جدید</span>
            </button>
          )}

          <button
            onClick={
              isPlaying
                ? () => {
                    setIsPlaying(false);
                    setActiveStepIndex(-1);
                  }
                : startPlay
            }
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-surface-900 text-white dark:bg-surface-100 dark:text-surface-900 hover:opacity-90 transition-all shadow-xs"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? "توقف پخش" : "پخش انیمیشن فلو"}</span>
          </button>
        </div>
      </div>

      {/* Flow View */}
      {activeView === "flow" && (
        <div
          className="bg-white dark:bg-surface-800 rounded-3xl border border-surface-200 dark:border-surface-700 overflow-hidden shadow-xs"
          style={{ height: "65vh" }}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={onNodeClick}
            nodeTypes={nodeTypes}
            fitView
            minZoom={0.25}
            maxZoom={2}
          >
            <Controls position="bottom-left" />
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1}
              className="!bg-surface-50 dark:!bg-surface-900"
            />
          </ReactFlow>
        </div>
      )}

      {/* Swimlane View */}
      {activeView === "swimlane" && (
        <div className="bg-white dark:bg-surface-800 rounded-3xl border border-surface-200 dark:border-surface-700 p-6 overflow-x-auto shadow-xs">
          <div className="min-w-[650px] space-y-4">
            {swimlaneRoles.map((roleId) => {
              const role = roles.find((r) => r.id === roleId);
              const stepsInLane = workflow.steps.filter((s) => s.ownerRoleId === roleId);
              return (
                <div
                  key={roleId}
                  className="flex items-stretch border border-surface-200 dark:border-surface-700 rounded-2xl overflow-hidden"
                >
                  <div className="w-36 flex-shrink-0 bg-surface-50 dark:bg-surface-750 p-4 flex flex-col justify-center border-l border-surface-200 dark:border-surface-700">
                    <span className="text-xs font-bold text-surface-900 dark:text-surface-100">
                      {role?.title}
                    </span>
                    <span className="text-[10px] text-surface-400 font-mono mt-0.5">
                      {role?.code}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center gap-3 p-4 min-h-[90px] flex-wrap bg-white dark:bg-surface-800">
                    {stepsInLane.map((step) => (
                      <button
                        key={step.id}
                        onClick={() => {
                          setSelectedStep(step);
                          setEditTitle(step.title);
                          setEditInput(step.input);
                          setEditOutput(step.output);
                          setEditSla(step.sla || "");
                          setEditControlPoint(step.controlPoint || "");
                        }}
                        className={cn(
                          "rounded-xl border p-3 text-xs text-right cursor-pointer transition-all hover:scale-102 shadow-2xs",
                          stepTypeColors[step.type],
                          step.isExceptionPath && "!border-red-400",
                          activeStepIndex === step.order && "ring-2 ring-brand-400 scale-105"
                        )}
                      >
                        <span className="text-[10px] text-surface-400 font-bold block">
                          مرحله {step.order + 1}
                        </span>
                        <p className="font-bold text-surface-800 dark:text-surface-100 mt-1">
                          {step.title}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Story View */}
      {activeView === "story" && (
        <div className="space-y-4">
          {workflow.steps.map((step, i) => {
            const role = roles.find((r) => r.id === step.ownerRoleId);
            const isActive = activeStepIndex === i;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "bg-white dark:bg-surface-800 rounded-2xl border border-surface-200 dark:border-surface-700 p-5 cursor-pointer transition-all shadow-xs",
                  isActive && "ring-2 ring-brand-400 shadow-md",
                  step.isExceptionPath && "border-r-4 border-r-red-400"
                )}
                onClick={() => {
                  setSelectedStep(step);
                  setEditTitle(step.title);
                  setEditInput(step.input);
                  setEditOutput(step.output);
                  setEditSla(step.sla || "");
                  setEditControlPoint(step.controlPoint || "");
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 text-sm font-black shadow-xs",
                      step.type === "start"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : step.type === "end"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : step.type === "decision"
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                        : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                    )}
                  >
                    {step.order + 1}
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 px-2.5 py-0.5 rounded-lg font-bold">
                        {role?.title}
                      </span>
                      {step.sla && (
                        <span className="text-[11px] text-brand-600 font-bold">
                          SLA: {step.sla}
                        </span>
                      )}
                      {step.controlPoint && (
                        <span className="text-[10px] text-purple-600 font-bold bg-purple-50 dark:bg-purple-950 px-2 py-0.5 rounded">
                          نقطه کنترل: {step.controlPoint}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-surface-900 dark:text-surface-100">
                      {step.title}
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs text-surface-500 pt-1">
                      <span>
                        <strong className="text-surface-600 dark:text-surface-400">ورودی:</strong> {step.input}
                      </span>
                      <span>
                        <strong className="text-surface-600 dark:text-surface-400">خروجی:</strong> {step.output}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Step Detail & Edit Drawer */}
      <AnimatePresence>
        {selectedStep && (
          <>
            <div className="fixed inset-0 bg-black/40 z-40" onClick={() => setSelectedStep(null)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-full max-w-md bg-white dark:bg-surface-800 shadow-2xl z-50 overflow-y-auto border-r border-surface-200 dark:border-surface-700 p-6 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-surface-200 dark:border-surface-700 pb-4">
                <div>
                  <span className="text-xs font-mono text-surface-400">
                    مرحله {selectedStep.order + 1} از {workflow.steps.length}
                  </span>
                  <h2 className="text-base font-bold text-surface-900 dark:text-surface-100 mt-0.5">
                    ویرایش مشخصات مرحله
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedStep(null)}
                  className="p-1.5 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold mb-1">عنوان مرحله</label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">ورودی مرحله (Input)</label>
                  <input
                    type="text"
                    value={editInput}
                    onChange={(e) => setEditInput(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">خروجی مرحله (Output)</label>
                  <input
                    type="text"
                    value={editOutput}
                    onChange={(e) => setEditOutput(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold mb-1">مهلت انجام (SLA)</label>
                    <input
                      type="text"
                      placeholder="مثال: ≤ ۲ ساعت"
                      value={editSla}
                      onChange={(e) => setEditSla(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                    />
                  </div>
                  <div>
                    <label className="block font-bold mb-1">نقطه کنترل داخلی</label>
                    <input
                      type="text"
                      placeholder="تأییدیه یا شرط"
                      value={editControlPoint}
                      onChange={(e) => setEditControlPoint(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                    />
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between border-t border-surface-200 dark:border-surface-700">
                  <button
                    onClick={handleSaveStep}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 shadow-sm"
                  >
                    <Check className="w-4 h-4" />
                    <span>ذخیره مرحله</span>
                  </button>

                  {adminMode && workflow.steps.length > 1 && (
                    <button
                      onClick={() => handleDeleteStep(selectedStep.id)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-700 font-bold px-3 py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>حذف مرحله</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Add Step Modal */}
      {newStepModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-surface-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-surface-200 dark:border-surface-700 space-y-4">
            <div className="flex items-center justify-between border-b border-surface-200 dark:border-surface-700 pb-3">
              <h3 className="font-bold text-base text-surface-900 dark:text-surface-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-brand-600" />
                افزودن مرحله جدید به {workflow.id}
              </h3>
              <button
                onClick={() => setNewStepModal(false)}
                className="p-1 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddStepSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">عنوان مرحله *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: بازرسی نهایی تجهیز"
                  value={newStepTitle}
                  onChange={(e) => setNewStepTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مسئول اجرا</label>
                  <select
                    value={newStepOwner}
                    onChange={(e) => setNewStepOwner(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                  >
                    {roles.map((r) => (
                      <option key={r.id} value={r.id}>{r.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">نوع مرحله</label>
                  <select
                    value={newStepType}
                    onChange={(e) => setNewStepType(e.target.value as StepType)}
                    className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                  >
                    <option value="task">اقدام عملیاتی (Task)</option>
                    <option value="decision">تصمیم‌گیری (Decision)</option>
                    <option value="control">نقطه کنترل (Control)</option>
                    <option value="end">پایان (End)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold mb-1">ورودی (Input)</label>
                <input
                  type="text"
                  placeholder="داده‌ها یا فرم ورودی"
                  value={newStepInput}
                  onChange={(e) => setNewStepInput(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                />
              </div>

              <div>
                <label className="block font-bold mb-1">خروجی (Output)</label>
                <input
                  type="text"
                  placeholder="نتیجه انجام این مرحله"
                  value={newStepOutput}
                  onChange={(e) => setNewStepOutput(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-750"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-surface-200 dark:border-surface-700">
                <button
                  type="button"
                  onClick={() => setNewStepModal(false)}
                  className="px-4 py-2 rounded-xl bg-surface-100 dark:bg-surface-700 font-bold hover:bg-surface-200"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 shadow-sm"
                >
                  افزودن مرحله
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
