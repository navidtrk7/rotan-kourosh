import { describe, it, expect } from "vitest";
import {
  calculateOverallProgress,
  formatPersianDate,
  getDisplayStatus,
  isOverdue,
  parseSafeIsoDate,
  validateRaciAccountable,
} from "./calculations";
import { validateAllData, validateRaciEntry } from "./schemas";
import { roles } from "@/data/roles";
import { workflows } from "@/data/workflows";
import { raciEntries } from "@/data/raci";
import { actions } from "@/data/actions";
import type { RaciEntry, TransformationAction } from "@/types";

describe("calculateOverallProgress", () => {
  it("computes weighted average across valid actions", () => {
    const sample: TransformationAction[] = [
      {
        id: "A1",
        title: "Task 1",
        gapId: "G1",
        ownerRoleId: "role-em",
        contributorRoleIds: [],
        phase: 0,
        status: "done",
        weight: 10,
        progress: 100,
        evidence: [{ id: "E1", title: "Doc", type: "file" }],
      },
      {
        id: "A2",
        title: "Task 2",
        gapId: "G1",
        ownerRoleId: "role-om",
        contributorRoleIds: [],
        phase: 1,
        status: "in-progress",
        weight: 10,
        progress: 50,
        evidence: [],
      },
    ];
    expect(calculateOverallProgress(sample)).toBe(75);
  });

  it("caps progress at 90% when status is done without evidence", () => {
    const sample: TransformationAction[] = [
      {
        id: "A1",
        title: "No Evidence Done",
        gapId: "G1",
        ownerRoleId: "role-em",
        contributorRoleIds: [],
        phase: 0,
        status: "done",
        weight: 10,
        progress: 100,
        evidence: [],
      },
    ];
    expect(calculateOverallProgress(sample)).toBe(90);
  });
});

describe("date parsing & overdue detection", () => {
  it("does not misinterpret legacy Jalali dates as Gregorian year 1405", () => {
    expect(parseSafeIsoDate("1405/08/30")).toBeNull();
    expect(parseSafeIsoDate("1405-08-30")).toBeNull();
    const action: TransformationAction = {
      id: "A-JALALI",
      title: "Legacy Jalali",
      gapId: "G1",
      ownerRoleId: "role-em",
      contributorRoleIds: [],
      phase: 1,
      status: "in-progress",
      weight: 5,
      progress: 40,
      dueDate: "1405/08/30",
      evidence: [],
    };
    expect(getDisplayStatus(action, new Date("2026-06-01T12:00:00Z"))).toBe("in-progress");
    expect(isOverdue(action)).toBe(false);
  });

  it("flags past ISO dueDate as overdue unless done", () => {
    const base: TransformationAction = {
      id: "A-ISO",
      title: "ISO Action",
      gapId: "G1",
      ownerRoleId: "role-em",
      contributorRoleIds: [],
      phase: 1,
      status: "in-progress",
      weight: 5,
      progress: 50,
      dueDate: "2025-07-15",
      evidence: [],
    };
    const refNow = new Date("2026-01-10T12:00:00Z");
    expect(getDisplayStatus(base, refNow)).toBe("overdue");
    expect(getDisplayStatus({ ...base, status: "done" }, refNow)).toBe("done");
    expect(getDisplayStatus({ ...base, dueDate: "2027-01-01" }, refNow)).toBe("in-progress");
  });

  it("formats ISO dates to Persian locale and preserves non-ISO strings", () => {
    const formatted = formatPersianDate("2025-07-15");
    expect(formatted).not.toBe("2025-07-15");
    expect(formatted.length).toBeGreaterThan(4);
    expect(formatPersianDate("1405/08/30")).toBe("1405/08/30");
    expect(formatPersianDate(undefined)).toBe("—");
  });
});

describe("RACI validation (including A/R)", () => {
  it("accepts a single A or A/R as valid Accountable", () => {
    const entryAR: RaciEntry = {
      processId: "P-1",
      processName: "Test Process",
      category: "Test",
      assignments: { EM: "A/R", OM: "C", MS: "I" },
    };
    expect(validateRaciAccountable(entryAR)).toEqual({
      valid: true,
      accountableCount: 1,
      accountableRoles: ["EM"],
    });
    expect(validateRaciEntry(entryAR).valid).toBe(true);
  });

  it("rejects zero or multiple Accountables", () => {
    const none: RaciEntry = {
      processId: "P-0",
      processName: "No A",
      category: "Test",
      assignments: { EM: "R", OM: "C" },
    };
    const multi: RaciEntry = {
      processId: "P-2",
      processName: "Two As",
      category: "Test",
      assignments: { EM: "A", OM: "A/R" },
    };
    expect(validateRaciAccountable(none).valid).toBe(false);
    expect(validateRaciAccountable(multi).valid).toBe(false);
    expect(validateRaciEntry(multi).valid).toBe(false);
  });
});

describe("seed data integrity", () => {
  it("validates all seed roles, workflows, RACI entries, and actions", () => {
    const result = validateAllData({ roles, workflows, raciEntries, actions });
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
  });
});
