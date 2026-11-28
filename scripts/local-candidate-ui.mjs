import { buildLocalCandidate, formatLocalCandidate, SYNTHETIC_EXAMPLE } from "./local-candidate.mjs";

const form = document.querySelector("#local-draft-form");
const example = document.querySelector("#local-example");
const output = document.querySelector("#local-output");
const status = document.querySelector("#local-status");
const fields = Object.fromEntries(["problem", "baseline", "constraints", "metric"].map((name) => [name, document.querySelector(`#local-${name}`)]));

if (form && example && output && status && Object.values(fields).every(Boolean)) {
  example.addEventListener("click", () => {
    for (const [name, value] of Object.entries(SYNTHETIC_EXAMPLE)) fields[name].value = value;
    status.textContent = "Synthetic example loaded. Select Generate to make a local draft.";
    output.hidden = true;
    fields.problem.focus();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      const values = Object.fromEntries(Object.entries(fields).map(([name, field]) => [name, field.value]));
      output.textContent = formatLocalCandidate(buildLocalCandidate(values));
      output.hidden = false;
      status.textContent = "Local deterministic draft ready. No model or prior-art search was used.";
    } catch (error) {
      output.hidden = true;
      status.textContent = error instanceof Error ? error.message : "Could not create a draft.";
    }
  });
}
