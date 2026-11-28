// Deterministic drafting aid. It performs no inference and makes no network calls.
export const SYNTHETIC_EXAMPLE = Object.freeze({
  problem: "Rainwater storage for a community garden often overflows during storms and runs dry between them.",
  baseline: "A standard rain barrel with a fixed overflow outlet.",
  constraints: "Use inexpensive parts and no mains electricity.",
  metric: "Litres of water available for irrigation after a dry spell.",
});

export function buildLocalCandidate(input) {
  const clean = (value) => typeof value === "string" ? value.trim().slice(0, 2000) : "";
  const problem = clean(input?.problem);
  const baseline = clean(input?.baseline);
  const constraints = clean(input?.constraints);
  const metric = clean(input?.metric);
  if (!problem) throw new Error("Describe the problem first.");
  const theme = /rain|overflow|water storage/i.test(problem)
    ? { title: "Rainwater overflow and storage concept", mechanism: "Propose an adjustable overflow diverter that sends surplus rainwater into a second closed container, with a manually operated outlet for irrigation. Check whether the containers, connections and outlet suit the actual setting." }
    : /water|irrigat|filter|garden/i.test(problem)
    ? { title: "Water-management test concept", mechanism: "Propose a replaceable filter or flow-control module with an accessible inspection point, selected for the specific water source and use. The required filtration and safe uses remain unknown." }
    : /energy|power|battery|heat|electric/i.test(problem)
      ? { title: "Energy-management test concept", mechanism: "Propose a monitor-and-switch module that records the relevant energy state and changes one adjustable operating condition for comparison with the baseline." }
      : /health|clinic|patient|medical|diagnos/i.test(problem)
        ? { title: "Health-workflow test concept", mechanism: "Explore a workflow that records and flags the stated issue for qualified human review; do not use it for clinical decisions." }
        : /software|data|digital|app|workflow/i.test(problem)
          ? { title: "Information-workflow test concept", mechanism: "Propose an event log that captures the relevant input, applies a visible rule to flag exceptions, and lets a person review and correct the result." }
          : { title: "Problem-focused test concept", mechanism: "Explore a measurable intervention that changes one part of the stated process and can be compared with current practice." };
  const questions = [
    baseline ? "Does the supplied baseline represent normal practice?" : "What existing approach will serve as the baseline?",
    metric ? "How will the supplied outcome be measured consistently?" : "What measurable outcome would show improvement or failure?",
    constraints ? "Which supplied constraint is essential, and how will compliance be measured?" : "What constraints, resources, and safety limits apply?",
    "What prior work or evidence might contradict this idea?",
  ];
  return {
    title: theme.title,
    problem,
    baseline: baseline || "Not supplied; select a real current-practice baseline.",
    constraints: constraints || "Not supplied; identify limits before testing.",
    metric: metric || "Not supplied; choose one measurable outcome.",
    mechanism: theme.mechanism,
    assumptions: "Assume that changing one controllable step might affect the stated outcome; the mechanism, feasibility, safety and novelty are unverified.",
    firstTest: `Compare the proposed intervention and baseline under matched conditions.\nBaseline: ${baseline || "Define a current-practice baseline."}\nMeasure for both: ${metric || "Choose a measurable outcome before testing."}\nBefore testing, define the required difference and a result that would reject the idea.`,
    questions,
  };
}

export function formatLocalCandidate(draft) {
  return [
    `DETERMINISTIC DRAFT — no AI model or prior-art search`,
    `\n${draft.title}`,
    `\nUSER-SUPPLIED PROBLEM\n${draft.problem}`,
    `\nBASELINE\n${draft.baseline}`,
    `\nCONSTRAINTS\n${draft.constraints}`,
    `\nMEASURE\n${draft.metric}`,
    `\nPROPOSED DIRECTION — UNVERIFIED\n${draft.mechanism}`,
    `\nASSUMPTIONS — UNVERIFIED\n${draft.assumptions}`,
    `\nFIRST FALSIFIABLE TEST — PROPOSED\n${draft.firstTest}`,
    `\nOPEN QUESTIONS\n${draft.questions.map((q) => `• ${q}`).join("\n")}`,
  ].join("\n");
}
