import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  UserPersona,
  ViewMode,
  Workflow,
  WorkflowStep,
  TransformationAction,
  ChecklistItem,
  Role,
  RaciEntry,
  RaciValue,
} from "@/types";
import { workflows as defaultWorkflows } from "@/data/workflows";
import { actions as defaultActions } from "@/data/actions";
import { checklistItems as defaultChecklists } from "@/data/checklists";
import { roles as defaultRoles } from "@/data/roles";
import { raciEntries as defaultRaci } from "@/data/raci";

interface AppState {
  // View mode for As-Is / To-Be comparison
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;

  // User persona for role switching
  persona: UserPersona;
  setPersona: (persona: UserPersona) => void;

  // Admin edit mode
  adminMode: boolean;
  setAdminMode: (admin: boolean) => void;
  toggleAdminMode: () => void;

  // Sidebar state (mobile)
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;

  // Dark mode
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  toggleDarkMode: () => void;

  // Command palette
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  // --- Dynamic Data & CRUD Actions ---
  workflows: Workflow[];
  actions: TransformationAction[];
  checklists: ChecklistItem[];
  roles: Role[];
  raciEntries: RaciEntry[];

  // Workflows CRUD
  addWorkflow: (workflow: Workflow) => void;
  updateWorkflow: (id: string, updates: Partial<Workflow>) => void;
  deleteWorkflow: (id: string) => void;
  addWorkflowStep: (workflowId: string, step: WorkflowStep) => void;
  updateWorkflowStep: (workflowId: string, stepId: string, updates: Partial<WorkflowStep>) => void;
  deleteWorkflowStep: (workflowId: string, stepId: string) => void;

  // Transformation Actions (Tasks) CRUD
  addAction: (action: TransformationAction) => void;
  updateAction: (id: string, updates: Partial<TransformationAction>) => void;
  deleteAction: (id: string) => void;

  // Checklist Items CRUD
  addChecklistItem: (item: ChecklistItem) => void;
  updateChecklistItem: (id: string, updates: Partial<ChecklistItem>) => void;
  deleteChecklistItem: (id: string) => void;
  toggleChecklistItem: (id: string) => void;

  // RACI CRUD
  updateRaciCell: (processId: string, roleCode: string, value: RaciValue) => void;

  // Roles CRUD
  updateRole: (id: string, updates: Partial<Role>) => void;

  // Reset to default seed data
  resetToDefaults: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      viewMode: "to-be",
      setViewMode: (mode) => set({ viewMode: mode }),

      persona: "executive",
      setPersona: (persona) =>
        set((s) => ({
          persona,
          adminMode: persona === "employee" ? false : s.adminMode,
        })),

      adminMode: true,
      setAdminMode: (admin) =>
        set((s) => ({
          adminMode: s.persona === "employee" ? false : admin,
        })),
      toggleAdminMode: () =>
        set((s) => ({
          adminMode: s.persona === "employee" ? false : !s.adminMode,
        })),

      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

      darkMode: false,
      setDarkMode: (dark) => set({ darkMode: dark }),
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),

      commandPaletteOpen: false,
      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),

      // Initial Data
      workflows: defaultWorkflows,
      actions: defaultActions,
      checklists: defaultChecklists,
      roles: defaultRoles,
      raciEntries: defaultRaci,

      // Workflow Actions
      addWorkflow: (workflow) =>
        set((state) => ({ workflows: [workflow, ...state.workflows] })),

      updateWorkflow: (id, updates) =>
        set((state) => ({
          workflows: state.workflows.map((wf) =>
            wf.id === id ? { ...wf, ...updates } : wf
          ),
        })),

      deleteWorkflow: (id) =>
        set((state) => ({
          workflows: state.workflows.filter((wf) => wf.id !== id),
        })),

      addWorkflowStep: (workflowId, step) =>
        set((state) => ({
          workflows: state.workflows.map((wf) => {
            if (wf.id !== workflowId) return wf;
            return {
              ...wf,
              steps: [...wf.steps, step],
            };
          }),
        })),

      updateWorkflowStep: (workflowId, stepId, updates) =>
        set((state) => ({
          workflows: state.workflows.map((wf) => {
            if (wf.id !== workflowId) return wf;
            return {
              ...wf,
              steps: wf.steps.map((st) =>
                st.id === stepId ? { ...st, ...updates } : st
              ),
            };
          }),
        })),

      deleteWorkflowStep: (workflowId, stepId) =>
        set((state) => ({
          workflows: state.workflows.map((wf) => {
            if (wf.id !== workflowId) return wf;
            return {
              ...wf,
              steps: wf.steps.filter((st) => st.id !== stepId),
            };
          }),
        })),

      // Transformation Action (Task) Actions
      addAction: (action) =>
        set((state) => ({ actions: [action, ...state.actions] })),

      updateAction: (id, updates) =>
        set((state) => ({
          actions: state.actions.map((act) =>
            act.id === id ? { ...act, ...updates } : act
          ),
        })),

      deleteAction: (id) =>
        set((state) => ({
          actions: state.actions.filter((act) => act.id !== id),
        })),

      // Checklist Actions
      addChecklistItem: (item) =>
        set((state) => ({ checklists: [item, ...state.checklists] })),

      updateChecklistItem: (id, updates) =>
        set((state) => ({
          checklists: state.checklists.map((it) =>
            it.id === id ? { ...it, ...updates } : it
          ),
        })),

      deleteChecklistItem: (id) =>
        set((state) => ({
          checklists: state.checklists.filter((it) => it.id !== id),
        })),

      toggleChecklistItem: (id) =>
        set((state) => ({
          checklists: state.checklists.map((it) =>
            it.id === id ? { ...it, completed: !it.completed } : it
          ),
        })),

      // RACI Actions
      updateRaciCell: (processId, roleCode, value) =>
        set((state) => ({
          raciEntries: state.raciEntries.map((entry) => {
            if (entry.processId !== processId) return entry;
            return {
              ...entry,
              assignments: {
                ...entry.assignments,
                [roleCode]: value,
              },
            };
          }),
        })),

      // Roles Actions
      updateRole: (id, updates) =>
        set((state) => ({
          roles: state.roles.map((r) =>
            r.id === id ? { ...r, ...updates } : r
          ),
        })),

      // Reset to defaults
      resetToDefaults: () =>
        set({
          workflows: defaultWorkflows,
          actions: defaultActions,
          checklists: defaultChecklists,
          roles: defaultRoles,
          raciEntries: defaultRaci,
        }),
    }),
    {
      name: "kourosh-club-platform-storage-v2",
      partialize: (state) => ({
        workflows: state.workflows,
        actions: state.actions,
        checklists: state.checklists,
        roles: state.roles,
        raciEntries: state.raciEntries,
        darkMode: state.darkMode,
        persona: state.persona,
        adminMode: state.adminMode,
      }),
    }
  )
);
