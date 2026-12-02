import { buildLocalCandidate } from './local-candidate.mjs';

export function registerActions(actions) {
  actions.register({
    name: 'draft_candidate',
    description: 'Use Innovator’s deterministic draft builder to get a proposed concept, unknowns and the first comparative test.',
    effect: 'read',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['problem'],
      properties: {
        problem: { type: 'string', minLength: 1, maxLength: 2000 },
        baseline: { type: 'string', maxLength: 2000 },
        constraints: { type: 'string', maxLength: 2000 },
        metric: { type: 'string', maxLength: 2000 },
      },
    },
    execute(input) {
      if (!input.problem.trim()) return { ok: false, reason: 'Describe the problem first.' };
      return { ok: true, draft: buildLocalCandidate(input) };
    },
  });
}
