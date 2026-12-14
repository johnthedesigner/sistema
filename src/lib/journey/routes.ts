/**
 * Maintain's routes, grouped by what you want to do (V8.14). Every route must be in one group; a test
 * checks it. The token build and the Figma update that several routes end with are said once per route,
 * as a line, not listed as steps.
 */
export const ROUTE_GROUPS: Array<{ id: string; title: string; line: string; illustration: string; routes: string[] }> = [
  { id: 'add', title: 'Add', line: 'Something new, built on the system.', illustration: 'columns', routes: ['add-component', 'build-a-page', 'add-mode', 'document-the-system'] },
  { id: 'check', title: 'Check', line: 'How the system and the code that uses it are holding up.', illustration: 'scan', routes: ['audit-component', 'audit-accessibility', 'audit-token-coverage', 'review-the-system'] },
  { id: 'change', title: 'Change', line: 'Something already decided, with the reasons recorded.', illustration: 'gate', routes: ['change-a-decision', 'bring-in-existing-colors', 'update-figma'] },
  { id: 'plan', title: 'Plan', line: 'What to do next, or a suggestion when you’re not sure.', illustration: 'walkway', routes: ['plan-next-iteration', 'not-sure'] },
]
