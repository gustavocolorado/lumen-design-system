// The invoice flow's rules, tested on the reducer: what Clara flags and how the user clears it.
import { describe, expect, it } from "vitest";
import { fieldStatus, initialState, issues, reducer, totalsCheck, type Action, type FlowState } from "../src/flow/invoice";

const run = (...actions: Action[]) => actions.reduce<FlowState>(reducer, initialState);
const start = (caseId: "a" | "b" | "c" | "unreadable" | "invalid"): Action => ({ type: "start", caseId, fileName: "f.pdf", fileKind: "pdf", fileUrl: "/f.pdf" });

describe("invoice flow", () => {
  it("case A: everything read with confidence, can continue", () => {
    const s = run(start("a"), { type: "finish" });
    expect(issues(s)).toEqual([]);
    expect(run(start("a"), { type: "finish" }, { type: "continue" }).phase).toBe("confirm");
  });

  it("case B: incomplete RFC and doubtful date are flagged; the supplier RFC and a confirmation clear them", () => {
    const s = run(start("b"), { type: "finish" });
    expect(issues(s).map((i) => i.key)).toEqual(["supplier_rfc", "due_date"]);
    expect(run(start("b"), { type: "finish" }, { type: "continue" }).attempted).toBe(true);
    const fixed = run(start("b"), { type: "finish" }, { type: "accept", key: "supplier_rfc", value: "TCA210407Q52" }, { type: "confirmField", key: "due_date" });
    expect(issues(fixed)).toEqual([]);
  });

  it("case B: a hand-typed RFC that's still short stays flagged as an error", () => {
    const s = run(start("b"), { type: "finish" }, { type: "edit", key: "supplier_rfc", value: "TCA2104" });
    expect(fieldStatus(s, "supplier_rfc")).toBe("mismatch");
  });

  it("case C: the misread total fails the totals check until it's fixed", () => {
    const s = run(start("c"), { type: "finish" });
    expect(totalsCheck(s)).toMatchObject({ ok: false, expected: 29000 });
    expect(fieldStatus(s, "total")).toBe("mismatch");
    const fixed = reducer(s, { type: "accept", key: "total", value: 29000 });
    expect(totalsCheck(fixed).ok).toBe(true);
    expect(issues(fixed)).toEqual([]);
  });

  it("recomputes on every edit: changing the subtotal breaks a total that matched", () => {
    const s = run(start("a"), { type: "finish" }, { type: "edit", key: "subtotal", value: 100 });
    expect(fieldStatus(s, "total")).toBe("mismatch");
  });

  it("failed reads stop with the right error, retryable or not", () => {
    expect(run(start("unreadable"), { type: "finish" })).toMatchObject({ phase: "failed", error: { retryable: true } });
    expect(run(start("invalid"), { type: "finish" })).toMatchObject({ phase: "failed", error: { retryable: false } });
  });
});
