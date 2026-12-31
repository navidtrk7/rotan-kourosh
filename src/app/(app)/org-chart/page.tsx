"use client";

import { useCallback, useEffect, useState, useMemo } from "react";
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
import { X } from "lucide-react";
import { people } from "@/data/people";
import type { Role } from "@/types";
import ViewToggle from "@/components/ui/ViewToggle";
import { useAppStore } from "@/lib/store";
import * as LucideIcons from "lucide-react";

function getRoleIcon(iconName?: string) {
  if (!iconName) return LucideIcons.User;
  return ((LucideIcons as unknown) as Record<string, React.ElementType>)[iconName] || LucideIcons.User;
}

function OrgNode({ data }: { data: { role: Role; person?: typeof people[0]; isNew?: boolean; isRemoved?: boolean; isChanged?: boolean } }) {
  const { role, person, isNew, isRemoved, isChanged } = data;
  const Icon = getRoleIcon(role.icon);

  let borderClass = "border-surface-200 dark:border-surface-700";
  if (isNew) borderClass = "border-green-400 border-2";
  if (isRemoved) borderClass = "border-red-400 border-2 opacity-50";
  if (isChanged) borderClass = "border-amber-400 border-2";

  return (
    <div className={`bg-white dark:bg-surface-800 rounded-xl shadow-sm border ${borderClass} p-3 min-w-[160px] cursor-pointer card-hover`}>
      <Handle type="target" position={Position.Top} className="!bg-brand-500 !w-2 !h-2" />
      <div className="flex items-center gap-2 mb-1">
        <div className="w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-950 flex items-center justify-center flex-shrink-0">
          <Icon className="w-4 h-4 text-brand-600 dark:text-brand-400" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold text-surface-900 dark:text-surface-100 truncate">{role.title}</p>
          <p className="text-[10px] text-surface-500">{role.code}</p>
        </div>
      </div>
      {person && person.status !== "vacant" && (
        <p className="text-[10px] text-surface-400 truncate mt-1">{person.fullName}</p>
      )}
      {person?.status === "vacant" && (
        <p className="text-[10px] text-red-400 mt-1">بدون متصدی</p>
      )}
      <div className="flex items-center gap-1 mt-1.5">
        <span className="text-[9px] bg-surface-100 dark:bg-surface-700 text-surface-500 px-1.5 py-0.5 rounded-full">
          {role.responsibilities.length} وظیفه
        </span>
        <span className="text-[9px] bg-surface-100 dark:bg-surface-700 text-surface-500 px-1.5 py-0.5 rounded-full">
          {role.kpis.length} KPI
        </span>
      </div>
      {isNew && <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full mt-1 inline-block">جدید</span>}
      {isRemoved && <span className="text-[9px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full mt-1 inline-block">حذف‌شده</span>}
      {isChanged && <span className="text-[9px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full mt-1 inline-block">تغییریافته</span>}
      <Handle type="source" position={Position.Bottom} className="!bg-brand-500 !w-2 !h-2" />
    </div>
  );
}

const nodeTypes = { orgNode: OrgNode };

function buildOrgChart(rolesList: Role[]) {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  const levelMap: Record<string, number> = {};
  const childrenCount: Record<string, string[]> = {};

  rolesList.forEach((r) => {
    if (r.reportsTo) {
      if (!childrenCount[r.reportsTo]) childrenCount[r.reportsTo] = [];
      childrenCount[r.reportsTo].push(r.id);
    }
  });

  function getLevel(roleId: string): number {
    if (levelMap[roleId] !== undefined) return levelMap[roleId];
    const role = rolesList.find((r) => r.id === roleId);
    if (!role || !role.reportsTo) {
      levelMap[roleId] = 0;
      return 0;
    }
    levelMap[roleId] = getLevel(role.reportsTo) + 1;
    return levelMap[roleId];
  }

  rolesList.forEach((r) => getLevel(r.id));

  const levelGroups: Record<number, Role[]> = {};
  rolesList.forEach((r) => {
    const lvl = levelMap[r.id];
    if (!levelGroups[lvl]) levelGroups[lvl] = [];
    levelGroups[lvl].push(r);
  });

  Object.entries(levelGroups).forEach(([level, rolesInLevel]) => {
    const lvl = parseInt(level);
    const totalWidth = rolesInLevel.length * 220;
    const startX = -totalWidth / 2;

    rolesInLevel.forEach((role, index) => {
      const person = people.find((p) => p.assignedRoleIds.includes(role.id));
      nodes.push({
        id: role.id,
        type: "orgNode",
        position: { x: startX + index * 220, y: lvl * 180 },
        data: { role, person },
      });

      if (role.reportsTo) {
        edges.push({
          id: `${role.reportsTo}-${role.id}`,
          source: role.reportsTo,
          target: role.id,
          type: "smoothstep",
          animated: false,
          style: { stroke: "var(--color-surface-300)", strokeWidth: 2 },
        });
      }
    });
  });

  return { nodes, edges };
}

export default function OrgChartPage() {
  const roles = useAppStore((s) => s.roles);
  const { nodes: computedNodes, edges: computedEdges } = useMemo(() => buildOrgChart(roles), [roles]);
  const [nodes, setNodes, onNodesChange] = useNodesState(computedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(computedEdges);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  useEffect(() => {
    setNodes(computedNodes);
    setEdges(computedEdges);
  }, [computedNodes, computedEdges, setNodes, setEdges]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const role = roles.find((r) => r.id === node.id);
      if (role) setSelectedRole(role);
    },
    [roles]
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-100">
            چارت سازمانی
          </h1>
          <p className="text-sm text-surface-500 mt-1">
            ساختار سازمانی باشگاه — روی هر نقش کلیک کنید
          </p>
        </div>
        <ViewToggle />
      </div>

      <div className="bg-white dark:bg-surface-800 rounded-xl border border-surface-200 dark:border-surface-700 overflow-hidden" style={{ height: "70vh" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.3}
          maxZoom={2}
          attributionPosition="bottom-left"
        >
          <Controls position="bottom-left" className="!bg-white dark:!bg-surface-700 !border-surface-200 dark:!border-surface-600 !rounded-lg !shadow-sm" />
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} className="!bg-surface-50 dark:!bg-surface-900" />
        </ReactFlow>
      </div>

      {/* Side Panel */}
      <AnimatePresence>
        {selectedRole && (
          <>
            <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setSelectedRole(null)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-full max-w-md bg-white dark:bg-surface-800 shadow-2xl z-50 overflow-y-auto border-r border-surface-200 dark:border-surface-700"
            >
              <div className="sticky top-0 bg-white dark:bg-surface-800 border-b border-surface-200 dark:border-surface-700 p-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                  {selectedRole.title}
                </h2>
                <button
                  onClick={() => setSelectedRole(null)}
                  className="p-1.5 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700"
                  aria-label="بستن"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 space-y-6">
                <div>
                  <p className="text-sm text-surface-500 mb-1">هدف شغل</p>
                  <p className="text-sm text-surface-800 dark:text-surface-200">{selectedRole.purpose}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-2">شرح وظایف</p>
                  <ul className="space-y-1.5">
                    {selectedRole.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 flex-shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-2">شاخص‌های عملکرد</p>
                  <div className="space-y-2">
                    {selectedRole.kpis.map((kpi, i) => (
                      <div key={i} className="bg-surface-50 dark:bg-surface-700 rounded-lg p-3">
                        <p className="text-sm font-medium text-surface-800 dark:text-surface-200">{kpi.label}</p>
                        <p className="text-xs text-surface-500 mt-0.5">هدف: {kpi.target}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-surface-700 dark:text-surface-300 mb-2">سطح اختیار</p>
                  <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                    selectedRole.authorityLevel === "high"
                      ? "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-400"
                      : selectedRole.authorityLevel === "medium"
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                      : "bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-400"
                  }`}>
                    {selectedRole.authorityLevel === "high" ? "بالا" : selectedRole.authorityLevel === "medium" ? "متوسط" : "پایین"}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
